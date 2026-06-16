/* ══════════════════════════════════════════════════════════
   CHESS.JS  ·  Made by Sukh
   Full chess engine — board-only UI, mobile responsive
   ══════════════════════════════════════════════════════════ */

// ── Constants ──────────────────────────────────────────────
const PAWN = 1,
  KNIGHT = 2,
  BISHOP = 3,
  ROOK = 4,
  QUEEN = 5,
  KING = 6;
const WHITE = 1,
  BLACK = -1;

// ── Embedded SVG pieces (Lichess CBurnett, CC BY-SA 3.0) ──
const PIECES = {
  wK: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0yMi41IDExLjYzVjZNMjAgOGg1Ii8+PHBhdGggZmlsbD0iI2ZmZiIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0yMi41IDI1czQuNS03LjUgMy0xMC41YzAgMC0xLTIuNS0zLTIuNXMtMyAyLjUtMyAyLjVjLTEuNSAzIDMgMTAuNSAzIDEwLjUiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTEuNSAzN2M1LjUgMy41IDE1LjUgMy41IDIxIDB2LTdzOS00LjUgNi0xMC41Yy00LTYuNS0xMy41LTMuNS0xNiA0VjI3di0zLjVjLTMuNS03LjUtMTMtMTAuNS0xNi00LTMgNiA1IDEwIDUgMTB6Ii8+PHBhdGggZD0iTTExLjUgMzBjNS41LTMgMTUuNS0zIDIxIDBtLTIxIDMuNWM1LjUtMyAxNS41LTMgMjEgMG0tMjEgMy41YzUuNS0zIDE1LjUtMyAyMSAwIi8+PC9nPjwvc3ZnPg==",
  wQ: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIGQ9Ik04IDEyYTIgMiAwIDEgMS00IDAgMiAyIDAgMSAxIDQgMG0xNi41LTQuNWEyIDIgMCAxIDEtNCAwIDIgMiAwIDEgMSA0IDBNNDEgMTJhMiAyIDAgMSAxLTQgMCAyIDIgMCAxIDEgNCAwTTE2IDguNWEyIDIgMCAxIDEtNCAwIDIgMiAwIDEgMSA0IDBNMzMgOWEyIDIgMCAxIDEtNCAwIDIgMiAwIDEgMSA0IDAiLz48cGF0aCBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTkgMjZjOC41LTEuNSAyMS0xLjUgMjcgMGwyLTEyLTcgMTFWMTFsLTUuNSAxMy41LTMtMTUtMyAxNS01LjUtMTRWMjVMNyAxNHoiLz48cGF0aCBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTkgMjZjMCAyIDEuNSAyIDIuNSA0IDEgMS41IDEgMSAuNSAzLjUtMS41IDEtMS41IDIuNS0xLjUgMi41LTEuNSAxLjUuNSAyLjUuNSAyLjUgNi41IDEgMTYuNSAxIDIzIDAgMCAwIDEuNS0xIDAtMi41IDAgMCAuNS0xLjUtMS0yLjUtLjUtMi41LS41LTIgLjUtMy41IDEtMiAyLjUtMiAyLjUtNC04LjUtMS41LTE4LjUtMS41LTI3IDB6Ii8+PHBhdGggZmlsbD0ibm9uZSIgZD0iTTExLjUgMzBjMy41LTEgMTguNS0xIDIyIDBNMTIgMzMuNWM2LTEgMTUtMSAyMSAwIi8+PC9nPjwvc3ZnPg==",
  wR: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBkPSJNOSAzOWgyN3YtM0g5em0zLTN2LTRoMjF2NHptLTEtMjJWOWg0djJoNVY5aDV2Mmg1VjloNHY1Ii8+PHBhdGggZD0ibTM0IDE0LTMgM0gxNGwtMy0zIi8+PHBhdGggc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0zMSAxN3YxMi41SDE0VjE3Ii8+PHBhdGggZD0ibTMxIDI5LjUgMS41IDIuNWgtMjBsMS41LTIuNSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0xMSAxNGgyMyIvPjwvZz48L3N2Zz4=",
  wB: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxnIGZpbGw9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJidXR0Ij48cGF0aCBkPSJNOSAzNmMzLjM5LS45NyAxMC4xMS40MyAxMy41LTIgMy4zOSAyLjQzIDEwLjExIDEuMDMgMTMuNSAyIDAgMCAxLjY1LjU0IDMgMi0uNjguOTctMS42NS45OS0zIC41LTMuMzktLjk3LTEwLjExLjQ2LTEzLjUtMS0zLjM5IDEuNDYtMTAuMTEuMDMtMTMuNSAxLTEuMzUuNDktMi4zMi40Ny0zLS41IDEuMzUtMS45NCAzLTIgMy0yeiIvPjxwYXRoIGQ9Ik0xNSAzMmMyLjUgMi41IDEyLjUgMi41IDE1IDAgLjUtMS41IDAtMiAwLTIgMC0yLjUtMi41LTQtMi41LTQgNS41LTEuNSA2LTExLjUtNS0xNS41LTExIDQtMTAuNSAxNC01IDE1LjUgMCAwLTIuNSAxLjUtMi41IDQgMCAwLS41LjUgMCAyeiIvPjxwYXRoIGQ9Ik0yNSA4YTIuNSAyLjUgMCAxIDEtNSAwIDIuNSAyLjUgMCAxIDEgNSAweiIvPjwvZz48cGF0aCBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBkPSJNMTcuNSAyNmgxME0xNSAzMGgxNW0tNy41LTE0LjV2NU0yMCAxOGg1Ii8+PC9nPjwvc3ZnPg==",
  wN: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMiAxMGMxMC41IDEgMTYuNSA4IDE2IDI5SDE1YzAtOSAxMC02LjUgOC0yMSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNCAxOGMuMzggMi45MS01LjU1IDcuMzctOCA5LTMgMi0yLjgyIDQuMzQtNSA0LTEuMDQyLS45NCAxLjQxLTMuMDQgMC0zLTEgMCAuMTkgMS4yMy0xIDItMSAwLTQuMDAzIDEtNC00IDAtMiA2LTEyIDYtMTJzMS44OS0xLjkgMi0zLjVjLS43My0uOTk0LS41LTItLjUtMyAxLTEgMyAyLjUgMyAyLjVoMnMuNzgtMS45OTIgMi41LTNjMSAwIDEgMyAxIDMiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNOS41IDI1LjVhLjUuNSAwIDEgMS0xIDAgLjUuNSAwIDEgMSAxIDBtNS40MzMtOS43NWEuNSAxLjUgMzAgMSAxLS44NjYtLjUuNSAxLjUgMzAgMSAxIC44NjYuNSIvPjwvZz48L3N2Zz4=",
  wP: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PHBhdGggZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41IiBkPSJNMjIuNSA5Yy0yLjIxIDAtNCAxLjc5LTQgNCAwIC44OS4yOSAxLjcxLjc4IDIuMzhDMTcuMzMgMTYuNSAxNiAxOC41OSAxNiAyMWMwIDIuMDMuOTQgMy44NCAyLjQxIDUuMDMtMyAxLjA2LTcuNDEgNS41NS03LjQxIDEzLjQ3aDIzYzAtNy45Mi00LjQxLTEyLjQxLTcuNDEtMTMuNDcgMS40Ny0xLjE5IDIuNDEtMyAyLjQxLTUuMDMgMC0yLjQxLTEuMzMtNC41LTMuMjgtNS42Mi40OS0uNjcuNzgtMS40OS43OC0yLjM4IDAtMi4yMS0xLjc5LTQtNC00eiIvPjwvc3ZnPg==",
  bK: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0yMi41IDExLjZWNiIvPjxwYXRoIGZpbGw9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBkPSJNMjIuNSAyNXM0LjUtNy41IDMtMTAuNWMwIDAtMS0yLjUtMy0yLjVzLTMgMi41LTMgMi41Yy0xLjUgMyAzIDEwLjUgMyAxMC41Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTExLjUgMzdhMjIuMyAyMi4zIDAgMCAwIDIxIDB2LTdzOS00LjUgNi0xMC41Yy00LTYuNS0xMy41LTMuNS0xNiA0VjI3di0zLjVjLTMuNS03LjUtMTMtMTAuNS0xNi00LTMgNiA1IDEwIDUgMTB6Ii8+PHBhdGggc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZD0iTTIwIDhoNSIvPjxwYXRoIHN0cm9rZT0iI2VjZWNlYyIgZD0iTTMyIDI5LjVzOC41LTQgNi05LjdDMzQuMSAxNCAyNSAxOCAyMi41IDI0LjZ2Mi4xLTIuMUMyMCAxOCA5LjkgMTQgNyAxOS45Yy0yLjUgNS42IDQuOCA5IDQuOCA5Ii8+PHBhdGggc3Ryb2tlPSIjZWNlY2VjIiBkPSJNMTEuNSAzMGM1LjUtMyAxNS41LTMgMjEgMG0tMjEgMy41YzUuNS0zIDE1LjUtMyAyMSAwbS0yMSAzLjVjNS41LTMgMTUuNS0zIDIxIDAiLz48L2c+PC9zdmc+",
  bQ: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxnIHN0cm9rZT0ibm9uZSI+PGNpcmNsZSBjeD0iNiIgY3k9IjEyIiByPSIyLjc1Ii8+PGNpcmNsZSBjeD0iMTQiIGN5PSI5IiByPSIyLjc1Ii8+PGNpcmNsZSBjeD0iMjIuNSIgY3k9IjgiIHI9IjIuNzUiLz48Y2lyY2xlIGN4PSIzMSIgY3k9IjkiIHI9IjIuNzUiLz48Y2lyY2xlIGN4PSIzOSIgY3k9IjEyIiByPSIyLjc1Ii8+PC9nPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBkPSJNOSAyNmM4LjUtMS41IDIxLTEuNSAyNyAwbDIuNS0xMi41TDMxIDI1bC0uMy0xNC4xLTUuMiAxMy42LTMtMTQuNS0zIDE0LjUtNS4yLTEzLjZMMTQgMjUgNi41IDEzLjV6Ii8+PHBhdGggc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIGQ9Ik05IDI2YzAgMiAxLjUgMiAyLjUgNCAxIDEuNSAxIDEgLjUgMy41LTEuNSAxLTEuNSAyLjUtMS41IDIuNS0xLjUgMS41LjUgMi41LjUgMi41IDYuNSAxIDE2LjUgMSAyMyAwIDAgMCAxLjUtMSAwLTIuNSAwIDAgLjUtMS41LTEtMi41LS41LTIuNS0uNS0yIC41LTMuNSAxLTIgMi41LTIgMi41LTQtOC41LTEuNS0xOC41LTEuNS0yNyAweiIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBkPSJNMTEgMzguNWEzNSAzNSAxIDAgMCAyMyAwIi8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZWNlY2VjIiBkPSJNMTEgMjlhMzUgMzUgMSAwIDEgMjMgMG0tMjEuNSAyLjVoMjBtLTIxIDNhMzUgMzUgMSAwIDAgMjIgMG0tMjMgM2EzNSAzNSAxIDAgMCAyNCAwIi8+PC9nPjwvc3ZnPg==",
  bR: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBkPSJNOSAzOWgyN3YtM0g5em0zLjUtNyAxLjUtMi41aDE3bDEuNSAyLjV6bS0uNSA0di00aDIxdjR6Ii8+PHBhdGggc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIGQ9Ik0xNCAyOS41di0xM2gxN3YxM3oiLz48cGF0aCBzdHJva2UtbGluZWNhcD0iYnV0dCIgZD0iTTE0IDE2LjUgMTEgMTRoMjNsLTMgMi41ek0xMSAxNFY5aDR2Mmg1VjloNXYyaDVWOWg0djV6Ii8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZWNlY2VjIiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2Utd2lkdGg9IjEiIGQ9Ik0xMiAzNS41aDIxbS0yMC00aDE5bS0xOC0yaDE3bS0xNy0xM2gxN00xMSAxNGgyMyIvPjwvZz48L3N2Zz4=",
  bB: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxnIGZpbGw9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ij48cGF0aCBkPSJNOSAzNmMzLjQtMSAxMC4xLjQgMTMuNS0yIDMuNCAyLjQgMTAuMSAxIDEzLjUgMiAwIDAgMS42LjUgMyAyLS43IDEtMS42IDEtMyAuNS0zLjQtMS0xMC4xLjUtMTMuNS0xLTMuNCAxLjUtMTAuMSAwLTEzLjUgMS0xLjQuNS0yLjMuNS0zLS41IDEuNC0yIDMtMiAzLTJ6Ii8+PHBhdGggZD0iTTE1IDMyYzIuNSAyLjUgMTIuNSAyLjUgMTUgMCAuNS0xLjUgMC0yIDAtMiAwLTIuNS0yLjUtNC0yLjUtNCA1LjUtMS41IDYtMTEuNS01LTE1LjUtMTEgNC0xMC41IDE0LTUgMTUuNSAwIDAtMi41IDEuNS0yLjUgNCAwIDAtLjUuNSAwIDJ6Ii8+PHBhdGggZD0iTTI1IDhhMi41IDIuNSAwIDEgMS01IDAgMi41IDIuNSAwIDEgMSA1IDB6Ii8+PC9nPjxwYXRoIHN0cm9rZT0iI2VjZWNlYyIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZD0iTTE3LjUgMjZoMTBNMTUgMzBoMTVtLTcuNS0xNC41djVNMjAgMThoNSIvPjwvZz48L3N2Zz4=",
  bN: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjUiPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0yMiAxMGMxMC41IDEgMTYuNSA4IDE2IDI5SDE1YzAtOSAxMC02LjUgOC0yMSIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0yNCAxOGMuMzggMi45MS01LjU1IDcuMzctOCA5LTMgMi0yLjgyIDQuMzQtNSA0LTEuMDQtLjk0IDEuNDEtMy4wNCAwLTMtMSAwIC4xOSAxLjIzLTEgMi0xIDAtNCAxLTQtNCAwLTIgNi0xMiA2LTEyczEuODktMS45IDItMy41Yy0uNzMtMS0uNS0yLS41LTMgMS0xIDMgMi41IDMgMi41aDJzLjc4LTIgMi41LTNjMSAwIDEgMyAxIDMiLz48cGF0aCBmaWxsPSIjZWNlY2VjIiBzdHJva2U9IiNlY2VjZWMiIGQ9Ik05LjUgMjUuNWEuNS41IDAgMSAxLTEgMCAuNS41IDAgMSAxIDEgMG01LjQzLTkuNzVhLjUgMS41IDMwIDEgMS0uODYtLjUuNSAxLjUgMzAgMSAxIC44Ni41Ii8+PHBhdGggZmlsbD0iI2VjZWNlYyIgc3Ryb2tlPSJub25lIiBkPSJtMjQuNTUgMTAuNC0uNDUgMS40NS41LjE1YzMuMTUgMSA1LjY1IDIuNDkgNy45IDYuNzVTMzUuNzUgMjkuMDYgMzUuMjUgMzlsLS4wNS41aDIuMjVsLjA1LS41Yy41LTEwLjA2LS44OC0xNi44NS0zLjI1LTIxLjM0cy01Ljc5LTYuNjQtOS4xOS03LjE2eiIvPjwvZz48L3N2Zz4=",
  bP: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NSA0NSI+PHBhdGggc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41IiBkPSJNMjIuNSA5YTQgNCAwIDAgMC0zLjIyIDYuMzggNi40OCA2LjQ4IDAgMCAwLS44NyAxMC42NWMtMyAxLjA2LTcuNDEgNS41NS03LjQxIDEzLjQ3aDIzYzAtNy45Mi00LjQxLTEyLjQxLTcuNDEtMTMuNDdhNi40NiA2LjQ2IDAgMCAwLS44Ny0xMC42NUE0LjAxIDQuMDEgMCAwIDAgMjIuNSA5eiIvPjwvc3ZnPg==",
};

const PCODE = {
  [KING]: ["wK", "bK"],
  [QUEEN]: ["wQ", "bQ"],
  [ROOK]: ["wR", "bR"],
  [BISHOP]: ["wB", "bB"],
  [KNIGHT]: ["wN", "bN"],
  [PAWN]: ["wP", "bP"],
};
function pieceUrl(p) {
  return PIECES[PCODE[Math.abs(p)][p > 0 ? 0 : 1]];
}

// Unicode for captured-pieces text (not used in UI now but kept for engine)
const W = { 6: "♔", 5: "♕", 4: "♖", 3: "♗", 2: "♘", 1: "♙" };
const B = { 6: "♚", 5: "♛", 4: "♜", 3: "♝", 2: "♞", 1: "♟" };

// ── Helpers ────────────────────────────────────────────────
const col = (p) => (p > 0 ? WHITE : p < 0 ? BLACK : 0);
const typ = (p) => Math.abs(p);
const ok = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
const toAN = (r, c) => String.fromCharCode(97 + c) + (8 - r);
const $ = (id) => document.getElementById(id);

// ── Initial Board (row 0 = rank 8, row 7 = rank 1) ────────
function mkBoard() {
  return [
    [-ROOK, -KNIGHT, -BISHOP, -QUEEN, -KING, -BISHOP, -KNIGHT, -ROOK],
    [-PAWN, -PAWN, -PAWN, -PAWN, -PAWN, -PAWN, -PAWN, -PAWN],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [PAWN, PAWN, PAWN, PAWN, PAWN, PAWN, PAWN, PAWN],
    [ROOK, KNIGHT, BISHOP, QUEEN, KING, BISHOP, KNIGHT, ROOK],
  ];
}

// ── Game State ─────────────────────────────────────────────
let G = {},
  STK = [];

// ── Insufficient Material Detection ───────────────────────
// Draw if neither side can force checkmate:
// K vs K, K+B vs K, K+N vs K, K+B vs K+B (same color bishops)
function insufficientMaterial(board) {
  const pieces = { w: [], b: [] };
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || typ(p) === KING) continue;
      if (p > 0) pieces.w.push({ t: typ(p), r, c });
      else pieces.b.push({ t: typ(p), r, c });
    }
  const w = pieces.w,
    b = pieces.b;
  // K vs K
  if (w.length === 0 && b.length === 0) return true;
  // K+minor vs K
  if (
    w.length === 0 &&
    b.length === 1 &&
    (b[0].t === BISHOP || b[0].t === KNIGHT)
  )
    return true;
  if (
    b.length === 0 &&
    w.length === 1 &&
    (w[0].t === BISHOP || w[0].t === KNIGHT)
  )
    return true;
  // K+B vs K+B (same square color)
  if (
    w.length === 1 &&
    b.length === 1 &&
    w[0].t === BISHOP &&
    b[0].t === BISHOP
  ) {
    const wSq = (w[0].r + w[0].c) % 2,
      bSq = (b[0].r + b[0].c) % 2;
    if (wSq === bSq) return true;
  }
  return false;
}

function newGame() {
  $("gameoverOverlay").classList.add("hidden");
  STK = [];
  G = {
    board: mkBoard(),
    turn: WHITE,
    sel: null,
    valid: [],
    ep: null,
    cr: { wK: true, wQ: true, bK: true, bQ: true },
    hist: [],
    capW: [],
    capB: [],
    last: null,
    pend: null,
    over: false,
  };
  render();
}

// ── Attack Detection ───────────────────────────────────────
function attacked(board, r, c, byColor) {
  const pd = byColor;
  if (ok(r + pd, c - 1) && board[r + pd][c - 1] === byColor * PAWN) return true;
  if (ok(r + pd, c + 1) && board[r + pd][c + 1] === byColor * PAWN) return true;
  for (const [dr, dc] of [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ])
    if (ok(r + dr, c + dc) && board[r + dr][c + dc] === byColor * KNIGHT)
      return true;
  for (const [dr, dc] of [
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ]) {
    let tr = r + dr,
      tc = c + dc;
    while (ok(tr, tc)) {
      if (board[tr][tc]) {
        if (
          board[tr][tc] === byColor * BISHOP ||
          board[tr][tc] === byColor * QUEEN
        )
          return true;
        break;
      }
      tr += dr;
      tc += dc;
    }
  }
  for (const [dr, dc] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]) {
    let tr = r + dr,
      tc = c + dc;
    while (ok(tr, tc)) {
      if (board[tr][tc]) {
        if (
          board[tr][tc] === byColor * ROOK ||
          board[tr][tc] === byColor * QUEEN
        )
          return true;
        break;
      }
      tr += dr;
      tc += dc;
    }
  }
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      if (ok(r + dr, c + dc) && board[r + dr][c + dc] === byColor * KING)
        return true;
    }
  return false;
}

function findKing(board, color) {
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) if (board[r][c] === color * KING) return [r, c];
  return null;
}
function inCheck(board, color) {
  const p = findKing(board, color);
  return p ? attacked(board, p[0], p[1], -color) : false;
}

// ── Move Generation ────────────────────────────────────────
function pseudo(board, r, c, ep, cr) {
  const p = board[r][c];
  if (!p) return [];
  const pc = col(p),
    pt = typ(p),
    mv = [];
  if (pt === PAWN) {
    const dir = -pc,
      sr = pc === WHITE ? 6 : 1;
    if (ok(r + dir, c) && !board[r + dir][c]) {
      mv.push([r + dir, c, null]);
      if (r === sr && !board[r + 2 * dir][c]) mv.push([r + 2 * dir, c, "dp"]);
    }
    for (const dc of [-1, 1])
      if (ok(r + dir, c + dc)) {
        if (col(board[r + dir][c + dc]) === -pc)
          mv.push([r + dir, c + dc, null]);
        else if (ep && ep[0] === r + dir && ep[1] === c + dc)
          mv.push([r + dir, c + dc, "ep"]);
      }
  } else if (pt === KNIGHT) {
    for (const [dr, dc] of [
      [-2, -1],
      [-2, 1],
      [-1, -2],
      [-1, 2],
      [1, -2],
      [1, 2],
      [2, -1],
      [2, 1],
    ])
      if (ok(r + dr, c + dc) && col(board[r + dr][c + dc]) !== pc)
        mv.push([r + dr, c + dc, null]);
  } else if (pt === BISHOP || pt === ROOK || pt === QUEEN) {
    const dirs = [];
    if (pt !== ROOK) dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    if (pt !== BISHOP) dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    for (const [dr, dc] of dirs) {
      let tr = r + dr,
        tc = c + dc;
      while (ok(tr, tc)) {
        if (col(board[tr][tc]) === pc) break;
        mv.push([tr, tc, null]);
        if (board[tr][tc]) break;
        tr += dr;
        tc += dc;
      }
    }
  } else if (pt === KING) {
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        if (ok(r + dr, c + dc) && col(board[r + dr][c + dc]) !== pc)
          mv.push([r + dr, c + dc, null]);
      }
    const br = pc === WHITE ? 7 : 0;
    if (r === br && c === 4) {
      // King-side: rook must still be on h1/h8, squares f & g empty
      if (
        (pc === WHITE ? cr.wK : cr.bK) &&
        board[br][7] === pc * ROOK &&
        !board[br][5] &&
        !board[br][6]
      )
        mv.push([br, 6, "cK"]);
      // Queen-side: rook must still be on a1/a8, squares b,c,d empty
      if (
        (pc === WHITE ? cr.wQ : cr.bQ) &&
        board[br][0] === pc * ROOK &&
        !board[br][3] &&
        !board[br][2] &&
        !board[br][1]
      )
        mv.push([br, 2, "cQ"]);
    }
  }
  return mv;
}

function legal(board, r, c, ep, cr) {
  const p = board[r][c];
  if (!p) return [];
  const pc = col(p),
    res = [];
  for (const [tr, tc, sp] of pseudo(board, r, c, ep, cr)) {
    const nb = board.map((row) => [...row]);
    nb[tr][tc] = p;
    nb[r][c] = 0;
    if (sp === "ep") nb[r][tc] = 0;
    if (sp === "cK") {
      if (
        attacked(board, r, 4, -pc) ||
        attacked(board, r, 5, -pc) ||
        attacked(board, r, 6, -pc)
      )
        continue;
      nb[tr][5] = pc * ROOK;
      nb[tr][7] = 0;
    }
    if (sp === "cQ") {
      if (
        attacked(board, r, 4, -pc) ||
        attacked(board, r, 3, -pc) ||
        attacked(board, r, 2, -pc)
      )
        continue;
      nb[tr][3] = pc * ROOK;
      nb[tr][0] = 0;
    }
    if (!inCheck(nb, pc)) res.push([tr, tc, sp]);
  }
  return res;
}

function anyLegal(board, color, ep, cr) {
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++)
      if (col(board[r][c]) === color && legal(board, r, c, ep, cr).length > 0)
        return true;
  return false;
}

// ── Apply Move ─────────────────────────────────────────────
function applyMove(board, fr, fc, tr, tc, sp, promo, ep, cr) {
  const nb = board.map((r) => [...r]);
  const p = nb[fr][fc],
    pc = col(p),
    pt = typ(p);
  let captured = nb[tr][tc],
    newEP = null;
  const ncr = { ...cr };
  nb[tr][tc] = p;
  nb[fr][fc] = 0;
  if (sp === "ep") {
    captured = nb[fr][tc];
    nb[fr][tc] = 0;
  }
  if (sp === "dp") newEP = [(fr + tr) / 2, tc];
  if (sp === "cK") {
    nb[tr][5] = pc * ROOK;
    nb[tr][7] = 0;
  }
  if (sp === "cQ") {
    nb[tr][3] = pc * ROOK;
    nb[tr][0] = 0;
  }
  if (pt === PAWN && (tr === 0 || tr === 7)) nb[tr][tc] = pc * (promo || QUEEN);
  if (pt === KING) {
    if (pc === WHITE) {
      ncr.wK = false;
      ncr.wQ = false;
    } else {
      ncr.bK = false;
      ncr.bQ = false;
    }
  }
  if (fr === 7 && fc === 0) ncr.wQ = false;
  if (fr === 7 && fc === 7) ncr.wK = false;
  if (fr === 0 && fc === 0) ncr.bQ = false;
  if (fr === 0 && fc === 7) ncr.bK = false;
  // Also revoke if the DESTINATION is a rook starting square (opponent captures it)
  if (tr === 7 && tc === 0) ncr.wQ = false;
  if (tr === 7 && tc === 7) ncr.wK = false;
  if (tr === 0 && tc === 0) ncr.bQ = false;
  if (tr === 0 && tc === 7) ncr.bK = false;
  return { nb, captured, newEP, ncr };
}

// ── Algebraic Notation ─────────────────────────────────────
const PTC = { 1: "", 2: "N", 3: "B", 4: "R", 5: "Q", 6: "K" };
const PCH = { 5: "Q", 4: "R", 3: "B", 2: "N" };
function mkNote(board, fr, fc, tr, tc, sp, promo) {
  if (sp === "cK") return "O-O";
  if (sp === "cQ") return "O-O-O";
  const p = board[fr][fc],
    pt = typ(p),
    cap = board[tr][tc] || (sp === "ep" ? 1 : 0);
  let n = PTC[pt];
  if (pt === PAWN && cap) n = String.fromCharCode(97 + fc);
  if (cap) n += "x";
  n += toAN(tr, tc);
  if (sp === "ep") n += "e.p.";
  if (pt === PAWN && (tr === 0 || tr === 7)) n += "=" + PCH[promo || 5];
  return n;
}

// ── Execute Move ───────────────────────────────────────────
function execMove(fr, fc, tr, tc, sp, promo) {
  STK.push(JSON.parse(JSON.stringify(G)));
  const n = mkNote(G.board, fr, fc, tr, tc, sp, promo);
  const { nb, captured, newEP, ncr } = applyMove(
    G.board,
    fr,
    fc,
    tr,
    tc,
    sp,
    promo,
    G.ep,
    G.cr,
  );
  G.board = nb;
  G.ep = newEP;
  G.cr = ncr;
  G.last = { fr, fc, tr, tc };
  if (captured) {
    if (G.turn === WHITE) G.capW.push(captured);
    else G.capB.push(captured);
  }
  G.hist.push(n);
  G.turn = -G.turn;
  G.sel = null;
  G.valid = [];
  const hasL = anyLegal(G.board, G.turn, G.ep, G.cr);
  const chk = inCheck(G.board, G.turn);
  if (!hasL) {
    G.over = true;
    G.hist[G.hist.length - 1] += chk ? "#" : "";
    showOver(
      chk ? "Checkmate" : "Stalemate",
      chk
        ? G.turn === BLACK
          ? "White wins!"
          : "Black wins!"
        : "Draw by stalemate.",
      chk ? (G.turn === BLACK ? "♔" : "♚") : "½",
    );
  } else if (insufficientMaterial(G.board)) {
    G.over = true;
    showOver("Draw", "Insufficient material.", "½");
  } else if (chk) {
    G.hist[G.hist.length - 1] += "+";
  }
  render();
}

// ── Click Handler ──────────────────────────────────────────
function onSqClick(e) {
  if (G.over || G.pend) return;
  const sq = e.currentTarget,
    r = +sq.dataset.r,
    c = +sq.dataset.c,
    piece = G.board[r][c];
  if (G.sel) {
    const mv = G.valid.find(([tr, tc]) => tr === r && tc === c);
    if (mv) {
      const [tr, tc, sp] = mv,
        mp = G.board[G.sel[0]][G.sel[1]];
      if (typ(mp) === PAWN && (tr === 0 || tr === 7)) {
        G.pend = { fr: G.sel[0], fc: G.sel[1], tr, tc, sp };
        G.sel = null;
        G.valid = [];
        showPromo(col(mp));
        render();
        return;
      }
      execMove(G.sel[0], G.sel[1], tr, tc, sp, null);
      return;
    }
    G.sel = null;
    G.valid = [];
  }
  if (piece && col(piece) === G.turn) {
    G.sel = [r, c];
    G.valid = legal(G.board, r, c, G.ep, G.cr);
  }
  render();
}

// ── Promotion ──────────────────────────────────────────────
function showPromo(color) {
  const el = $("promoOpts");
  el.innerHTML = "";
  [QUEEN, ROOK, BISHOP, KNIGHT].forEach((pt) => {
    const d = document.createElement("div");
    d.className = "promo-opt";
    const img = document.createElement("img");
    img.src = pieceUrl(color * pt);
    img.className = color === WHITE ? "wp-img" : "bp-img";
    d.appendChild(img);
    d.onclick = () => {
      $("promoOverlay").classList.add("hidden");
      const { fr, fc, tr, tc, sp } = G.pend;
      G.pend = null;
      execMove(fr, fc, tr, tc, sp, pt);
    };
    el.appendChild(d);
  });
  $("promoOverlay").classList.remove("hidden");
}

function showOver(title, msg, icon) {
  $("goIcon").textContent = icon;
  $("goTitle").textContent = title;
  $("goMsg").textContent = msg;
  $("gameoverOverlay").classList.remove("hidden");
}

// ── Render Board ───────────────────────────────────────────
function render() {
  const boardEl = $("board");
  boardEl.innerHTML = "";
  const [sr, sc] = G.sel || [-1, -1];
  const vk = new Set(G.valid.map(([r, c]) => r + "," + c));
  const ck = new Set(
    G.valid
      .filter(([tr, tc, sp]) => G.board[tr][tc] || sp === "ep")
      .map(([r, c]) => r + "," + c),
  );
  const king = findKing(G.board, G.turn) || [-1, -1];
  const chk = inCheck(G.board, G.turn);

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement("div");
      sq.className = "sq " + ((r + c) % 2 === 0 ? "light" : "dark");
      sq.dataset.r = r;
      sq.dataset.c = c;
      if (r === sr && c === sc) sq.classList.add("selected");
      if (G.last) {
        if (r === G.last.fr && c === G.last.fc) sq.classList.add("last-from");
        if (r === G.last.tr && c === G.last.tc) sq.classList.add("last-to");
      }
      if (chk && r === king[0] && c === king[1]) sq.classList.add("in-check");
      const key = r + "," + c;
      if (vk.has(key))
        sq.classList.add(ck.has(key) ? "valid-cap" : "valid-move");
      const p = G.board[r][c];
      if (p) {
        const img = document.createElement("img");
        img.className = "piece " + (p > 0 ? "wp-img" : "bp-img");
        img.src = pieceUrl(p);
        img.draggable = false;
        sq.appendChild(img);
      }
      sq.addEventListener("click", onSqClick);
      boardEl.appendChild(sq);
    }
  }

  // Coordinate labels
  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];
  const mf = (id) => {
    const el = $(id);
    el.innerHTML = "";
    files.forEach((f) => {
      const s = document.createElement("span");
      s.textContent = f;
      el.appendChild(s);
    });
  };
  const mr = (id) => {
    const el = $(id);
    el.innerHTML = "";
    ranks.forEach((r) => {
      const s = document.createElement("span");
      s.textContent = r;
      el.appendChild(s);
    });
  };
  mf("fileTop");
  mf("fileBottom");
  mr("rankLeft");
  mr("rankRight");
}

newGame();
