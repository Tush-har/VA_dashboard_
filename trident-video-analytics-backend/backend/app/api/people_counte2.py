# app/api/people_counter.py

from fastapi import APIRouter, Query, HTTPException
from fastapi.responses import StreamingResponse
from pymongo import ASCENDING, DESCENDING
from datetime import datetime, timezone
from collections import defaultdict
from app.core.database import get_db
import io

router = APIRouter()


# ══════════════════════════════════════════════════════════════════════════
# GET /api/people-counter/get_count
# ══════════════════════════════════════════════════════════════════════════

@router.get("/get_count")
async def get_count():
    db  = get_db()
    doc = await db.people_counter.find_one({}, sort=[("timestamp", DESCENDING)])

    if doc is None:
        return {
            "count":     0,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "camera_id": "CAM-01",
        }

    return {
        "count":     doc["count"],
        "timestamp": doc["timestamp"].isoformat(),
        "camera_id": doc.get("camera_id", "CAM-01"),
    }


# ══════════════════════════════════════════════════════════════════════════
# GET /api/people-counter/day_report?start=2026-03-01&end=2026-03-04
# ══════════════════════════════════════════════════════════════════════════

@router.get("/day_report")
async def day_report(
    start: str = Query(..., description="Start date  YYYY-MM-DD"),
    end:   str = Query(..., description="End date    YYYY-MM-DD (inclusive)"),
):
    # ── Parse dates ───────────────────────────────────────────────────────
    try:
        start_dt = datetime.strptime(start, "%Y-%m-%d").replace(tzinfo=timezone.utc)
        end_dt   = datetime.strptime(end,   "%Y-%m-%d").replace(
            hour=23, minute=59, second=59, tzinfo=timezone.utc
        )
    except ValueError:
        raise HTTPException(400, "Dates must be YYYY-MM-DD")

    if end_dt < start_dt:
        raise HTTPException(400, "end must be >= start")

    # ── Fetch from MongoDB ────────────────────────────────────────────────
    db     = get_db()
    cursor = db.people_counter.find(
        {"timestamp": {"$gte": start_dt, "$lte": end_dt}},
        sort=[("timestamp", ASCENDING)],
    )
    records = await cursor.to_list(length=10_000)

    if not records:
        raise HTTPException(404, f"No data found between {start} and {end}")

    # ── Daily aggregation ─────────────────────────────────────────────────
    daily: dict[str, list[int]] = defaultdict(list)
    for r in records:
        daily[r["timestamp"].strftime("%Y-%m-%d")].append(r["count"])

    summary_rows = [
        {
            "Date":           day,
            "Avg People":     round(sum(c) / len(c), 2),
            "Max People":     max(c),
            "Min People":     min(c),
            "Total Readings": len(c),
        }
        for day in sorted(daily)
        for c in [daily[day]]
    ]

    # ── openpyxl ─────────────────────────────────────────────────────────
    try:
        import openpyxl
        from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
        from openpyxl.utils import get_column_letter
    except ImportError:
        raise HTTPException(500, "Run: pip install openpyxl")

    # colours
    BRAND    = "1E3A5F"
    ACCENT   = "2E86AB"
    LT_BLUE  = "D6EAF8"
    LT_GREY  = "F2F4F6"
    WHITE    = "FFFFFF"
    GREY_BD  = "BDC3C7"

    thin        = Side(style="thin", color=GREY_BD)
    full_border = Border(left=thin, right=thin, top=thin, bottom=thin)

    def hdr(cell, text, bg=ACCENT, fg=WHITE):
        cell.value     = text
        cell.font      = Font(name="Arial", bold=True, size=10, color=fg)
        cell.fill      = PatternFill("solid", fgColor=bg)
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border    = full_border

    def dat(cell, value, fmt=None, center=True):
        cell.value     = value
        cell.font      = Font(name="Arial", size=10)
        cell.border    = full_border
        cell.alignment = Alignment(horizontal="center" if center else "left", vertical="center")
        if fmt:
            cell.number_format = fmt

    def zebra_row(ws, row, cols):
        color = LT_BLUE if row % 2 == 0 else WHITE
        fill  = PatternFill("solid", fgColor=color)
        for c in range(1, cols + 1):
            ws.cell(row=row, column=c).fill = fill

    wb  = openpyxl.Workbook()
    gen = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    # ════════════════════════════════════════════════════════════════════
    # Sheet 1 – Daily Summary
    # ════════════════════════════════════════════════════════════════════
    ws1 = wb.active
    ws1.title = "Daily Summary"
    ws1.sheet_view.showGridLines = False

    # Title
    ws1.merge_cells("A1:E1")
    c = ws1["A1"]
    c.value     = f"People Counter Report  |  {start}  →  {end}"
    c.font      = Font(name="Arial", bold=True, size=14, color=WHITE)
    c.fill      = PatternFill("solid", fgColor=BRAND)
    c.alignment = Alignment(horizontal="center", vertical="center")
    ws1.row_dimensions[1].height = 36

    # Sub-title
    ws1.merge_cells("A2:E2")
    c = ws1["A2"]
    c.value     = f"Generated: {gen}   |   Camera: CAM-01   |   Total records: {len(records)}"
    c.font      = Font(name="Arial", size=9, italic=True, color="555555")
    c.fill      = PatternFill("solid", fgColor=LT_GREY)
    c.alignment = Alignment(horizontal="center", vertical="center")
    ws1.row_dimensions[2].height = 18

    # Column headers
    s1_cols  = ["Date", "Avg People", "Max People", "Min People", "Total Readings"]
    s1_width = [16,      14,           14,           14,           16]
    for ci, (h, w) in enumerate(zip(s1_cols, s1_width), 1):
        ws1.column_dimensions[get_column_letter(ci)].width = w
        hdr(ws1.cell(3, ci), h)
    ws1.row_dimensions[3].height = 22

    # Data rows
    for ri, row in enumerate(summary_rows, 4):
        zebra_row(ws1, ri, 5)
        ws1.row_dimensions[ri].height = 18
        dat(ws1.cell(ri, 1), row["Date"])
        dat(ws1.cell(ri, 2), row["Avg People"],     fmt="0.00")
        dat(ws1.cell(ri, 3), row["Max People"],     fmt="0")
        dat(ws1.cell(ri, 4), row["Min People"],     fmt="0")
        dat(ws1.cell(ri, 5), row["Total Readings"], fmt="0")

    # Totals
    tr = len(summary_rows) + 4
    ws1.row_dimensions[tr].height = 20
    brand_fill = PatternFill("solid", fgColor=BRAND)
    brand_font = Font(name="Arial", bold=True, size=10, color=WHITE)
    for ci in range(1, 6):
        c = ws1.cell(tr, ci)
        c.fill = brand_fill; c.font = brand_font; c.border = full_border
        c.alignment = Alignment(horizontal="center", vertical="center")

    avgs = [r["Avg People"] for r in summary_rows]
    ws1.cell(tr, 1).value = "TOTAL / AVERAGE"
    ws1.cell(tr, 2).value = round(sum(avgs) / len(avgs), 2)
    ws1.cell(tr, 3).value = max(r["Max People"] for r in summary_rows)
    ws1.cell(tr, 4).value = min(r["Min People"] for r in summary_rows)
    ws1.cell(tr, 5).value = sum(r["Total Readings"] for r in summary_rows)

    # ════════════════════════════════════════════════════════════════════
    # Sheet 2 – Raw Data
    # ════════════════════════════════════════════════════════════════════
    ws2 = wb.create_sheet("Raw Data")
    ws2.sheet_view.showGridLines = False

    ws2.merge_cells("A1:C1")
    c = ws2["A1"]
    c.value     = f"Raw Readings  |  {start}  →  {end}  |  {len(records)} records"
    c.font      = Font(name="Arial", bold=True, size=13, color=WHITE)
    c.fill      = PatternFill("solid", fgColor=BRAND)
    c.alignment = Alignment(horizontal="center", vertical="center")
    ws2.row_dimensions[1].height = 32

    for ci, (h, w) in enumerate(zip(["#", "Timestamp (UTC)", "People Count"], [6, 26, 16]), 1):
        ws2.column_dimensions[get_column_letter(ci)].width = w
        hdr(ws2.cell(2, ci), h)
    ws2.row_dimensions[2].height = 20

    for ri, rec in enumerate(records, 1):
        rn = ri + 2
        zebra_row(ws2, rn, 3)
        ws2.row_dimensions[rn].height = 16
        dat(ws2.cell(rn, 1), ri)
        dat(ws2.cell(rn, 2), rec["timestamp"].strftime("%Y-%m-%d  %H:%M:%S"))
        dat(ws2.cell(rn, 3), rec["count"], fmt="0")

    # ── Serialize & return ────────────────────────────────────────────────
    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)

    filename = f"people_counter_{start}_to_{end}.xlsx"
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )
