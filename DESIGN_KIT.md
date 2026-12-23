# Kyro glass design kit

A restrained, jewel-toned glass system for personal websites, dashboards and developer tools. The companion `design-system.css` contains portable variables. No external fonts or scripts are required.

## Palette

| Role | Hex | Use |
| --- | --- | --- |
| Base | #0A1222 | Background |
| Surface | #161F35 | Dark panels |
| Ink | #F4F5FF | Headings and primary labels |
| Muted | #C0CCDF | Body copy |
| Soft | #9AAAC2 | Secondary labels |
| Ice | #B6D4FF | Primary controls |
| Lilac | #CFB7FD | Interface design |
| Mint | #9BE9D6 | Systems and collaboration |
| Rose | #F2B6D6 | Creative work |
| Amber | #F2CA83 | Puzzle and utility projects |
| Moss | #C7DFA0 | Minecraft building |

Use accents for one visual focus per component, not entire paragraphs. Keep light ink on the dark surfaces. On bright buttons, use dark ink. Check text contrast against the actual composed gradient in each implementation.

## Typography

Use Inter if it is already available, then Segoe UI or the native system sans. For small technical labels, use Cascadia Code or the system monospace. Do not depend on a remote font.

| Role | Size | Weight | Line height |
| --- | --- | --- | --- |
| Hero | 3.1 to 6rem | 750 | 1.04 |
| Section | 2 to 3.05rem | 720 | 1.12 |
| Card title | 1.35rem | 720 | 1.24 |
| Body | .93rem | 400 | 1.54 |
| Supporting | .8rem | 500 | 1.45 |
| Eyebrow | .7rem | 650 | 1.4 |

Hero and headings use slightly tight tracking; paragraphs use normal tracking. Technical labels use a little wider tracking.

## Surfaces and motion

- Build glass with a dark translucent layer, a fine bright edge, one soft inner highlight and a restrained shadow.
- Use rounded panels, small consistent control radii and an even spacing scale. Do not stack glass borders around every element.
- Keep interactive controls visibly focused, with a clear touch target and text or accessible names.
- Animate deliberate actions, not every visible element. Use short eased transitions, visible feedback and a non-moving equivalent when reduced motion is enabled.
- For project cards, keep structure consistent while changing the accent, illustration and description.
