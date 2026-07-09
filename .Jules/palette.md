## 2023-10-27 - Icon-only Buttons Missing Accessibility Labels
**Learning:** Found a recurring pattern where icon-only buttons (like notifications, close buttons, time adjusters) were missing `accessibilityLabel` and `accessibilityRole`. Without these, screen reader users have no context for what the button does.
**Action:** Always add descriptive `accessibilityLabel` and `accessibilityRole="button"` attributes to interactive elements (`<Pressable>`, `<TouchableOpacity>`) that contain only icons and lack textual context.
