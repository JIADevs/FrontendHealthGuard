"""Genera tokens.json (formato DTCG de tres capas) para el sistema de diseño de Helu.

Uso (desde esta carpeta):
    python3 build-tokens.py   # escribe tokens.json y tokens.css

Editar los valores aquí, no en tokens.json/tokens.css.
"""
import json
from pathlib import Path

C = lambda v: {"$value": v, "$type": "color"}
D = lambda v: {"$value": v, "$type": "dimension"}
F = lambda v: {"$value": v, "$type": "fontFamily"}
W = lambda v: {"$value": v, "$type": "fontWeight"}
T = lambda v: {"$value": v, "$type": "duration"}
B = lambda v: {"$value": v, "$type": "cubicBezier"}

SCALES = {
    # A + C «Sereno preciso» (2026-11-27): neutros fríos y un solo azul de acción
    "gray": {"25": "#F4F5F7", "50": "#F2F4F7", "200": "#E4E7EC", "300": "#D0D5DD", "400": "#858D9D",
             "500": "#667085", "600": "#475467", "700": "#344054", "900": "#101828"},
    "blue": {"50": "#EEF3FF", "100": "#D5E0FB", "700": "#1D4ED8"},
    "helu": {"300": "#6C93E6", "500": "#2A55C4", "800": "#18378C"},
    "green": {"50": "#ECFDF3", "500": "#17B26A", "600": "#079455", "700": "#067647"},
    "red": {"50": "#FEF2F2", "200": "#FECACA", "600": "#DC2626", "700": "#B91C1C"},
    "amber": {"50": "#FFFAEB", "500": "#F79009", "700": "#B54708"},
    "pink": {"700": "#C11574"},
    "sky": {"50": "#F0F9FF", "700": "#026AA2"},
    "cyan": {"700": "#0E7090"},
    "violet": {"50": "#F4F3FF", "600": "#6941C6", "700": "#5925DC"},
    "mood": {"1": "#D92D20", "2": "#F38744", "3": "#FAC515", "4": "#66C61C", "5": "#079455"},
    # modo oscuro: A + C todavía no lo define; quedan los valores de la v2
    "slate": {"50": "#F8FAFC", "300": "#CBD5E1", "400": "#94A3B8", "700": "#334155", "800": "#1E293B",
              "900": "#0F172A", "950": "#0C1222"},
    "dark": {"blue-300": "#93C5FD", "blue-400": "#60A5FA", "green-400": "#4ADE80", "amber-400": "#FBBF24",
             "red-400": "#F87171", "sky-300": "#7DD3FC", "orange-400": "#FB923C"},
}


def R(path):
    return "{primitive.color." + path + "}"


primitive = {
    "color": {**{k: {s: C(x) for s, x in v.items()} for k, v in SCALES.items()}, "white": C("#FFFFFF")},
    "space": {k: D(v) for k, v in {"1": "4px", "2": "8px", "3": "12px", "4": "16px",
                                   "5": "20px", "6": "24px", "8": "32px", "12": "48px"}.items()},
    "radius": {k: D(v) for k, v in {"chip": "999px", "selector": "10px", "sm": "12px", "md": "14px",
                                    "lg": "16px", "card-tight": "18px", "card": "20px", "sheet": "24px"}.items()},
    "font": {"display": F("'Inter Display', Inter, system-ui, sans-serif"), "body": F("Inter, system-ui, sans-serif")},
}

# Color de módulo: solo el trazo del ícono principal (fg). El tile es gris (bg) y `solid` es el punto del Calendario.
FEATURES = {"mission": "blue.700", "medication": "amber.700", "appointment": "pink.700", "document": "sky.700",
            "backpack": "cyan.700", "treatment": "violet.600", "wellbeing": "green.700",
            "notification": "blue.700"}
RGB = {"blue": "59, 130, 246", "amber": "245, 158, 11", "pink": "236, 72, 153", "sky": "14, 165, 233",
       "teal": "20, 184, 166", "violet": "139, 92, 246", "emerald": "16, 185, 129"}
DARK_FEATURE = {"mission": "blue", "medication": "amber", "appointment": "pink", "document": "sky",
                "backpack": "teal", "ai": "violet", "treatment": "violet", "wellbeing": "emerald",
                "notification": "blue"}

features = {k: {"bg": C(R("gray.50")), "fg": C(R(v)), "solid": C(R(v))} for k, v in FEATURES.items()}
features["ai"] = {"bg": C(R("violet.50")), "fg": C(R("violet.700")), "solid": C(R("violet.700"))}

semantic = {
    "color": {
        "brand": {"solid": C(R("blue.700")), "tint": C(R("blue.50")), "tint-border": C(R("blue.100")),
                  "text": C(R("blue.700")), "focus": C(R("blue.700")),
                  "helu": C(R("helu.500")), "helu-light": C(R("helu.300")), "helu-dark": C(R("helu.800"))},
        "bg": C(R("gray.25")), "surface": C(R("white")), "surface-muted": C(R("gray.50")),
        "border": C(R("gray.200")), "border-input": C(R("gray.300")), "border-button": C(R("gray.400")),
        "text": {"primary": C(R("gray.900")), "secondary": C(R("gray.500")), "muted": C(R("gray.500")),
                 "label": C(R("gray.700")), "on-muted": C(R("gray.600")), "icon": C(R("gray.600")),
                 "on-solid": C(R("white"))},
        "success": {"bg": C(R("green.50")), "fg": C(R("green.700")), "solid": C(R("green.600")),
                    "graphic": C(R("green.500"))},
        "warning": {"bg": C(R("amber.50")), "fg": C(R("amber.700"))},
        "danger": {"bg": C(R("red.50")), "fg": C(R("red.700")), "solid": C(R("red.600")),
                   "border": C(R("red.200"))},
        "info": {"bg": C(R("sky.50")), "fg": C(R("sky.700"))},
        "feature": features,
        # Racha (A + C): corazón con la paleta de Helu, días hechos en verde de éxito, texto en tinta
        "motivation": {"streak": C(R("helu.500")), "streak-light": C(R("helu.300")),
                       "streak-bg": C(R("white")), "streak-border": C(R("gray.200")),
                       "streak-solid": C(R("helu.800")), "streak-text": C(R("gray.900")),
                       "level": C(R("amber.500")), "progress": C(R("green.500")),
                       "track": C(R("gray.200"))},
        "mood": {k: C(R("mood." + k)) for k in "12345"},
        "overlay": C("rgba(16, 24, 40, 0.5)"),
    },
    "font": {"display": F("{primitive.font.display}"), "body": F("{primitive.font.body}")},
}

component = {
    "button": {"height": D("48px"), "height-sm": D("44px"), "radius": D("{primitive.radius.md}"),
               "radius-sm": D("{primitive.radius.sm}"), "font": F("{primitive.font.body}"), "weight": W("600"),
               "font-size": D("15px"), "pressed-scale": D("0.97"),
               "primary-bg": C("{semantic.color.brand.solid}"),
               "danger-bg": C("{semantic.color.danger.solid}"),
               "secondary-bg": C("{semantic.color.surface}"), "secondary-fg": C("{semantic.color.text.label}"),
               "secondary-border": C("{semantic.color.border-button}")},
    "card": {"bg": C("{semantic.color.surface}"), "border": C("rgba(16, 24, 40, 0.06)"),
             "radius": D("{primitive.radius.card}"), "radius-tight": D("{primitive.radius.card-tight}"),
             "padding": D("16px"),
             "shadow": D("0 1px 2px rgba(16, 24, 40, 0.04), 0 12px 32px -22px rgba(16, 24, 40, 0.22)"),
             "pressed-scale": D("0.98")},
    "action-bar": {"shadow": D("0 -1px 0 #E4E7EC, 0 -16px 40px -24px rgba(16, 24, 40, 0.25)")},
    "toast": {"shadow": D("0 10px 30px -12px rgba(16, 24, 40, 0.3)")},
    "fab": {"radius": D("18px"), "shadow": D("0 10px 24px -10px rgba(29, 78, 216, 0.6)")},
    "input": {"bg": C("{semantic.color.surface}"), "border": C("{semantic.color.border-input}"),
              "border-focus": C("{semantic.color.brand.focus}"), "halo": C("rgba(29, 78, 216, 0.12)"),
              "radius": D("{primitive.radius.sm}"), "height": D("48px")},
    "chip": {"radius": D("{primitive.radius.chip}"), "font-size": D("13px"), "height-option": D("44px")},
    "selector": {"radius": D("{primitive.radius.selector}")},
    "segmented": {"radius": D("{primitive.radius.sm}"), "item-radius": D("9px")},
    "icon-button": {"size": D("44px"), "pressed-scale": D("0.94")},
    "sheet": {"radius": D("{primitive.radius.sheet}")},
    "modal": {"radius": D("{primitive.radius.card}"), "width": D("560px")},
    "tile": {"size": D("40px"), "radius": D("{primitive.radius.sm}"), "radius-lg": D("{primitive.radius.lg}")},
    "touch": {"min": D("44px")},
    "focus-ring": {"width": D("4px"), "offset": D("0px")},
    "timeline": {"rail": D("3px"), "node": D("30px"), "node-current": D("40px"), "halo": D("5px")},
    # DS_MOTION de la página A + C
    "motion": {"instant": T("100ms"), "fast": T("150ms"), "check": T("180ms"), "control": T("200ms"),
               "base": T("250ms"), "detail": T("280ms"), "toast": T("300ms"), "slow": T("350ms"),
               "sheet": T("380ms"), "ring": T("600ms"), "rail": T("700ms"), "exit": T("180ms"),
               "stagger": T("90ms"), "highlight": T("1200ms"), "skeleton-pulse": T("1600ms"),
               "skeleton-delay": T("200ms"), "skeleton-min": T("400ms"),
               "ease-out": B("cubic-bezier(0.2, 0, 0, 1)"), "ease-in": B("cubic-bezier(0.4, 0, 1, 1)"),
               "ease-standard": B("cubic-bezier(0.2, 0, 0, 1)"), "ease-sheet": B("cubic-bezier(0.18, 0.9, 0.25, 1)")},
}

dark = {
    "color": {
        "brand": {"solid": C("#2563EB"), "tint": C("rgba(59, 130, 246, 0.14)"),
                  "tint-border": C("rgba(59, 130, 246, 0.3)"), "text": C(R("dark.blue-300")),
                  "focus": C(R("dark.blue-400"))},
        "bg": C(R("slate.950")), "surface": C(R("slate.800")), "surface-muted": C(R("slate.900")),
        "border": C(R("slate.700")),
        "text": {"primary": C(R("slate.50")), "secondary": C(R("slate.400")), "muted": C(R("slate.400")),
                 "on-muted": C(R("slate.300")), "on-solid": C(R("white")),
                 # Without these two, dark mode inherited #344054 / #475467 (~1.3:1 on the surface): QA #171, Flujo 31.
                 "label": C(R("slate.300")), "icon": C(R("slate.400"))},
        "success": {"bg": C("rgba(34, 197, 94, 0.12)"), "fg": C(R("dark.green-400"))},
        "warning": {"bg": C("rgba(245, 158, 11, 0.12)"), "fg": C(R("dark.amber-400"))},
        "danger": {"bg": C("rgba(239, 68, 68, 0.12)"), "fg": C(R("dark.red-400"))},
        "info": {"bg": C("rgba(14, 165, 233, 0.12)"), "fg": C(R("dark.sky-300"))},
        "feature": {k: {"bg": C(f"rgba({RGB[s]}, 0.12)")} for k, s in DARK_FEATURE.items()},
        "motivation": {"streak-bg": C("rgba(249, 115, 22, 0.12)"), "streak-border": C("rgba(249, 115, 22, 0.35)"),
                       "streak-text": C(R("dark.orange-400")), "track": C(R("slate.700"))},
    }
}

def as_var(node):
    """Los tokens de componente apuntan a variables semánticas (var(--color-…)) para seguir el modo oscuro."""
    for v in node.values():
        if isinstance(v, dict) and "$value" in v:
            val = v["$value"]
            if isinstance(val, str) and val.startswith("{semantic."):
                v["$value"] = "var(--" + val[len("{semantic."):-1].replace(".", "-") + ")"
        elif isinstance(v, dict):
            as_var(v)


as_var(component)

doc = {
    "$schema": "https://design-tokens.org/schema.json",
    "$description": "Helu · Sistema de diseño A + C (Sereno preciso). Reglas en MASTER.md",
    "primitive": primitive, "semantic": semantic, "component": component, "dark": {"semantic": dark},
}
out = Path(__file__).with_name("tokens.json")
out.write_text(json.dumps(doc, ensure_ascii=False, indent=2), encoding="utf-8")
print("Generado:", out)


def flat(node, prefix, out, refs):
    for k, v in node.items():
        if isinstance(v, dict) and "$value" in v:
            val = v["$value"]
            if isinstance(val, str) and val.startswith("{"):
                val = refs(val[1:-1])
            out.append((prefix + k, val))
        elif isinstance(v, dict):
            flat(v, prefix + k + "-", out, refs)


def resolve(path):
    node = doc
    for part in path.split("."):
        node = node[part]
    val = node["$value"]
    return resolve(val[1:-1]) if isinstance(val, str) and val.startswith("{") else val


def block(title, selector, node, prefix):
    rows = []
    flat(node, prefix, rows, resolve)
    return f"/* === {title} === */\n{selector} {{\n" + "".join(f"  --{k}: {v};\n" for k, v in rows) + "}\n"


css = "/* Design Tokens - generado por build-tokens.py; no editar a mano */\n\n" + "\n".join([
    block("PRIMITIVES", ":root", primitive, "primitive-"),
    block("SEMANTIC", ":root", semantic, ""),
    block("COMPONENTS", ":root", component, ""),
    block("DARK MODE", '[data-theme="dark"], .dark', dark, ""),
])
Path(__file__).with_name("tokens.css").write_text(css, encoding="utf-8")
print("Generado:", Path(__file__).with_name("tokens.css"))
