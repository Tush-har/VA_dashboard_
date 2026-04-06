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
    records = await cursor.to_list(length=50_000)

    if not records:
        raise HTTPException(404, f"No data found between {start} and {end}")

    # ── Hourly aggregation ────────────────────────────────────────────────
    # key: (date_str, hour_int) → list of counts recorded in that hour
    hourly: dict[tuple, list[int]] = defaultdict(list)
    for r in records:
        ts  = r["timestamp"]
        key = (ts.strftime("%Y-%m-%d"), ts.hour)
        hourly[key].append(r["count"])

    # Build rows sorted by date then hour
    hour_rows = []
    for (date_str, hour) in sorted(hourly.keys()):
        counts = hourly[(date_str, hour)]

        # e.g.  "10:00 AM – 11:00 AM"
        fmt        = "%I:%M %p"
        start_lbl  = datetime.strptime(f"{date_str} {hour}:00",          "%Y-%m-%d %H:%M").strftime(fmt)
        end_lbl    = datetime.strptime(f"{date_str} {(hour + 1) % 24}:00", "%Y-%m-%d %H:%M").strftime(fmt)

        hour_rows.append({
            "Date":       date_str,
            "Hour Slot":  f"{start_lbl} – {end_lbl}",
            "Avg People": round(sum(counts) / len(counts), 2),
            "Max People": max(counts),
            "Min People": min(counts),
            "Readings":   len(counts),
        })

    # ── openpyxl setup ────────────────────────────────────────────────────
    try:
        import openpyxl
        from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
        from openpyxl.utils import get_column_letter
    except ImportError:
        raise HTTPException(500, "Run: pip install openpyxl")

    BRAND   = "1E3A5F"
    ACCENT  = "2E86AB"
    LT_GREY = "F2F4F6"
    WHITE   = "FFFFFF"
    GREY_BD = "BDC3C7"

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
        cell.alignment = Alignment(
            horizontal="center" if center else "left", vertical="center"
        )
        if fmt:
            cell.number_format = fmt

    wb  = openpyxl.Workbook()
    gen = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    # ════════════════════════════════════════════════════════════════════
    # Sheet – Hourly People Count
    # ════════════════════════════════════════════════════════════════════
    ws = wb.active
    ws.title = "Hourly Report"
    ws.sheet_view.showGridLines = False

    # Title
    ws.merge_cells("A1:F1")
    c = ws["A1"]
    c.value     = f"People Counter  |  {start}  →  {end}  |  Hourly Report"
    c.font      = Font(name="Arial", bold=True, size=14, color=WHITE)
    c.fill      = PatternFill("solid", fgColor=BRAND)
    c.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[1].height = 36

    # Sub-title
    ws.merge_cells("A2:F2")
    c = ws["A2"]
    c.value     = f"Generated: {gen}   |   Camera: CAM-01   |   Total records: {len(records)}"
    c.font      = Font(name="Arial", size=9, italic=True, color="555555")
    c.fill      = PatternFill("solid", fgColor=LT_GREY)
    c.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[2].height = 18

    # Column headers
    col_defs = [
        ("Date",        14),
        ("Hour Slot",   24),
        ("Avg People",  13),
        ("Max People",  13),
        ("Min People",  13),
        ("Readings",    11),
    ]
    for ci, (label, width) in enumerate(col_defs, 1):
        ws.column_dimensions[get_column_letter(ci)].width = width
        hdr(ws.cell(3, ci), label)
    ws.row_dimensions[3].height = 22

    # Data rows — alternate background colour per calendar day
    DAY_TINTS  = ["EBF5FB", "FDFEFE"]
    day_index: dict[str, int] = {}

    for ri, row in enumerate(hour_rows, 4):
        if row["Date"] not in day_index:
            day_index[row["Date"]] = len(day_index)
        tint = DAY_TINTS[day_index[row["Date"]] % 2]
        row_fill = PatternFill("solid", fgColor=tint)
        for ci in range(1, 7):
            ws.cell(ri, ci).fill = row_fill

        ws.row_dimensions[ri].height = 18
        dat(ws.cell(ri, 1), row["Date"])
        dat(ws.cell(ri, 2), row["Hour Slot"])
        dat(ws.cell(ri, 3), row["Avg People"],  fmt="0.00")
        dat(ws.cell(ri, 4), row["Max People"],  fmt="0")
        dat(ws.cell(ri, 5), row["Min People"],  fmt="0")
        dat(ws.cell(ri, 6), row["Readings"],    fmt="0")

    # Totals row
    tr = len(hour_rows) + 4
    ws.row_dimensions[tr].height = 20
    brand_fill = PatternFill("solid", fgColor=BRAND)
    brand_font = Font(name="Arial", bold=True, size=10, color=WHITE)
    for ci in range(1, 7):
        c = ws.cell(tr, ci)
        c.fill = brand_fill; c.font = brand_font; c.border = full_border
        c.alignment = Alignment(horizontal="center", vertical="center")

    all_avgs = [r["Avg People"] for r in hour_rows]
    ws.cell(tr, 1).value = "OVERALL"
    ws.cell(tr, 2).value = f"{len(hour_rows)} hour slots across {len(day_index)} day(s)"
    ws.cell(tr, 3).value = round(sum(all_avgs) / len(all_avgs), 2)
    ws.cell(tr, 4).value = max(r["Max People"] for r in hour_rows)
    ws.cell(tr, 5).value = min(r["Min People"] for r in hour_rows)
    ws.cell(tr, 6).value = sum(r["Readings"]   for r in hour_rows)

    # ── Serialize & stream ────────────────────────────────────────────────
    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)

    filename = f"people_counter_{start}_to_{end}.xlsx"
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )
