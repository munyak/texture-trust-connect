# Kanun Curls Rebrand - Bold Crown Theme

## What Changed

### Brand Identity
- **Name:** HairConnect → **Kanun Curls**
- **Tagline:** "Crown Your Kids Right"
- **Theme:** Bold Crown (Dark/Gold premium palette)

### Color Palette
| Color | HSL | Hex (approx) | Usage |
|-------|-----|--------------|-------|
| Background | 30 15% 6% | #0D0D0D | Main dark bg |
| Gold Primary | 42 75% 55% | #D4A853 | CTAs, accents |
| Card | 30 12% 10% | #1A1A1A | Cards, sections |
| Foreground | 40 20% 95% | #F5F0E8 | Text |
| Muted | 30 10% 55% | #8B8580 | Secondary text |

### New Images (AI-Generated)
All images specifically target the core audience: **white moms finding culturally competent stylists for mixed kids**

| File | Description |
|------|-------------|
| `hero-mom-stylist-daughter.png` | White mom watching Black stylist braid her mixed daughter's hair in salon |
| `mom-learning-braiding.png` | White mom learning to braid from Black stylist at home |
| `child-braids-portrait.png` | Happy mixed girl with knotless braids and gold beads |
| `in-home-styling.png` | In-home appointment: stylist with travel kit doing boy's hair |
| `stylist-profile-hero.png` | Professional Black female stylist headshot |
| `kanuncurls-logo.png` | Bold Crown logo with tagline |

### Files Modified
- `src/index.css` - Bold Crown color theme
- `src/pages/Welcome.tsx` - Brand name, tagline, hero copy

### Files Added
- `src/index-bold-crown.css` - The active theme
- `src/index-original.css` - Original HairConnect theme (backup)
- 6 new images in `src/assets/`

## To Switch Themes

### Back to Original (Coral/Warm)
```bash
cp src/index-original.css src/index.css
```

### Bold Crown Theme (Current)
```bash
cp src/index-bold-crown.css src/index.css
```

## To Push Changes
```bash
git push origin main
```

Lovable will auto-deploy from the main branch.

## Brand Guidelines
Full brand identity system: `/kanun-curls/brand/BRAND-IDENTITY.md`

---
*Rebranded: 2026-02-17*
