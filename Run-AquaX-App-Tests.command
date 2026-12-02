#!/usr/bin/env bash
# Double-click in Finder to run the AquaX app tests on the iOS Simulator or an Android emulator (opens Terminal).
# First time only: right-click > Open, then Open, so macOS allows it.
cd "$(dirname "$0")" || exit 1
ROOT="${AQX_ROOT:-$PWD}"
[[ ! -d "$ROOT/test-tasks" && -d "../AquaX-Testing-v2.1/test-tasks" ]] && ROOT="$(cd ../AquaX-Testing-v2.1 && pwd)"
export AQX_ROOT="$ROOT"

pause_exit() { echo; read -r -p "กด Enter เพื่อปิดหน้าต่าง / Press Enter to close " _; exit "${1:-0}"; }

clear
echo "=============================================="
echo "  AquaX app tests (Maestro: iOS / Android)"
echo "=============================================="

if [[ ! -f "$ROOT/aquax-accounts.local.env" ]]; then
  echo
  echo "ยังไม่มีไฟล์ $ROOT/aquax-accounts.local.env"
  echo "Copy .env.example to aquax-accounts.local.env, fill it in, then run again."
  pause_exit 1
fi

echo
echo "เลือกเครื่องที่จะรัน / Choose the platform:"
echo "  1) iOS Simulator (default)"
echo "  2) Android emulator"
read -r -p "> " p
case "${p:-1}" in
  1) export PLATFORM=ios; REPORT_DIR="$ROOT/test-reports" ;;
  2) export PLATFORM=android; REPORT_DIR="$ROOT/test-reports/android" ;;
  *) echo "Invalid choice"; pause_exit 1 ;;
esac

TASKS=($(./maestro/run.sh --list | grep -v '^ '))
echo
echo "เลือกชุดที่จะรัน / Choose what to run:"
echo "  1) TT-SMOKE (default)"
echo "  2) All tasks that have flows"
echo "  3) Choose one task"
echo "  4) List tasks and flows only"
echo "  q) Quit"
read -r -p "> " choice

ARGS=()
case "${choice:-1}" in
  1) ARGS=(TT-SMOKE) ;;
  2) ARGS=(all) ;;
  3) i=1; for t in "${TASKS[@]}"; do echo "  $i) $t"; i=$((i+1)); done
     read -r -p "Task number > " n
     [[ "$n" =~ ^[0-9]+$ && $n -ge 1 && $n -le ${#TASKS[@]} ]] || { echo "Invalid choice"; pause_exit 1; }
     ARGS=("${TASKS[$((n-1))]}") ;;
  4) ./maestro/run.sh --list; pause_exit 0 ;;
  q|Q) exit 0 ;;
  *) echo "Invalid choice"; pause_exit 1 ;;
esac

echo
read -r -p "รัน flow ที่แก้ข้อมูลด้วยไหม (ห้ามใช้กับบัญชี demo) / Also run data-changing flows? [y/N] " w
[[ "$w" =~ ^[Yy]$ ]] && export ALLOW_WRITE=1

echo
./maestro/run.sh "${ARGS[@]}"
rc=$?

echo
if [[ $rc -eq 0 ]]; then echo "เสร็จ: flow ผ่านทั้งหมด / Done: all flows passed"
else echo "เสร็จ: มี flow ไม่ผ่านหรือมีปัญหา (exit $rc) / Done with failures"; fi
echo "ผลอยู่ที่ $REPORT_DIR/ — สคริปต์ใส่ PASS / FAIL / BLOCKED ให้แล้ว ให้ตรวจเฉพาะเคส FAIL และ BLOCKED"
open "$REPORT_DIR" >/dev/null 2>&1 || true
pause_exit $rc
