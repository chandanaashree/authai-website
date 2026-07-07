"""
keystroke_features.py
======================
Converts BROWSER-captured keydown/keyup events into the exact same 31
features the CMU-trained model expects (ported from live_smart_auth.py's
build_features(), which used pynput - OS-level keyboard capture that only
works when the Python script itself has focus on a real keyboard session).

Why this had to change for the website:
  pynput captures keystrokes on whatever machine RUNS THE SCRIPT. In a
  web app, the person types into their BROWSER (the client) - Flask (the
  server) has no access to that keyboard at all. So instead, a small bit
  of JavaScript in the React frontend listens to keydown/keyup on the
  actual <input>, timestamps them with performance.now(), and posts the
  raw event list here. This module rebuilds the identical 31 features
  from that JSON instead of from pynput's presses list.

Expected input: a list of events, each:
    { "code": "KeyT", "type": "down" | "up", "time": <float, ms> }
`code` must be the browser's event.code (physical key, locale-independent):
  Period, KeyT, KeyI, KeyE, Digit5, ShiftLeft/ShiftRight, KeyR, KeyO,
  KeyA, KeyN, KeyL, Enter
"""

TARGET_TEXT = ".tie5Roanl"

# The exact 31 feature columns the CMU-trained model expects, in order.
# Identical to FEATURE_ORDER in live_smart_auth.py.
FEATURE_ORDER = [
    "H.period", "DD.period.t", "UD.period.t",
    "H.t", "DD.t.i", "UD.t.i",
    "H.i", "DD.i.e", "UD.i.e",
    "H.e", "DD.e.five", "UD.e.five",
    "H.five", "DD.five.Shift.r", "UD.five.Shift.r",
    "H.Shift.r", "DD.Shift.r.o", "UD.Shift.r.o",
    "H.o", "DD.o.a", "UD.o.a",
    "H.a", "DD.a.n", "UD.a.n",
    "H.n", "DD.n.l", "UD.n.l",
    "H.l", "DD.l.Return", "UD.l.Return",
    "H.Return",
]

# Map browser event.code -> the internal label used by FEATURE_ORDER.
CODE_TO_LABEL = {
    "Period": "period",
    "KeyT": "t",
    "KeyI": "i",
    "KeyE": "e",
    "Digit5": "five",
    "ShiftLeft": "SHIFT",
    "ShiftRight": "SHIFT",
    "KeyR": "r",
    "KeyO": "o",
    "KeyA": "a",
    "KeyN": "n",
    "KeyL": "l",
    "Enter": "RETURN",
    "NumpadEnter": "RETURN",
}

NEEDED_LABELS = ["period", "t", "i", "e", "five", "SHIFT", "r",
                 "o", "a", "n", "l", "RETURN"]


class KeystrokeCaptureError(Exception):
    pass


def _pair_events(events):
    """Group raw down/up events into (label, down_time, up_time) tuples,
    keeping only the FIRST down/up pair seen per label (matches the
    original pynput script's behavior for the Shift-held-during-R case)."""
    pending = {}
    got = {}
    for e in events:
        code = e.get("code")
        label = CODE_TO_LABEL.get(code)
        if label is None:
            continue  # ignore keys outside the phrase (e.g. Backspace)

        if e.get("type") == "down":
            if label not in pending:
                pending[label] = e.get("time")
        elif e.get("type") == "up":
            if label in pending and label not in got:
                got[label] = (pending.pop(label), e.get("time"))

    return got


def build_features_from_events(events):
    """events: list of {"code": str, "type": "down"|"up", "time": float (ms)}
    Returns a list of 31 floats in FEATURE_ORDER, or raises
    KeystrokeCaptureError with a human-readable reason if the sample is
    unusable (missing keys, out of order, etc.)."""
    got = _pair_events(events)

    missing = [n for n in NEEDED_LABELS if n not in got]
    if missing:
        raise KeystrokeCaptureError(
            f"Missing key(s) in captured sample: {', '.join(missing)}. Please retype the phrase carefully."
        )

    def H(label):
        d, u = got[label]
        return (u - d) / 1000.0  # ms -> seconds, matching CMU units

    def DOWN(label):
        return got[label][0] / 1000.0

    def UP(label):
        return got[label][1] / 1000.0

    feats = {
        "H.period": H("period"),
        "DD.period.t": DOWN("t") - DOWN("period"),
        "UD.period.t": DOWN("t") - UP("period"),
        "H.t": H("t"),
        "DD.t.i": DOWN("i") - DOWN("t"),
        "UD.t.i": DOWN("i") - UP("t"),
        "H.i": H("i"),
        "DD.i.e": DOWN("e") - DOWN("i"),
        "UD.i.e": DOWN("e") - UP("i"),
        "H.e": H("e"),
        "DD.e.five": DOWN("five") - DOWN("e"),
        "UD.e.five": DOWN("five") - UP("e"),
        "H.five": H("five"),
        "DD.five.Shift.r": DOWN("SHIFT") - DOWN("five"),
        "UD.five.Shift.r": DOWN("SHIFT") - UP("five"),
        "H.Shift.r": H("SHIFT"),
        "DD.Shift.r.o": DOWN("o") - DOWN("SHIFT"),
        "UD.Shift.r.o": DOWN("o") - UP("r"),
        "H.o": H("o"),
        "DD.o.a": DOWN("a") - DOWN("o"),
        "UD.o.a": DOWN("a") - UP("o"),
        "H.a": H("a"),
        "DD.a.n": DOWN("n") - DOWN("a"),
        "UD.a.n": DOWN("n") - UP("a"),
        "H.n": H("n"),
        "DD.n.l": DOWN("l") - DOWN("n"),
        "UD.n.l": DOWN("l") - UP("n"),
        "H.l": H("l"),
        "DD.l.Return": DOWN("RETURN") - DOWN("l"),
        "UD.l.Return": DOWN("RETURN") - UP("l"),
        "H.Return": H("RETURN"),
    }
    return [feats[c] for c in FEATURE_ORDER]
