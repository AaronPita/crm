# Create React Component

Creates a new reusable React component in `resources/js/Components/`.

Component name: **$ARGUMENTS**

Use the **frontend** agent to build this component.

## What to produce

1. `resources/js/Components/$ARGUMENTS.jsx` — the component file
2. Props clearly defined at the top with destructuring
3. Tailwind CSS for styling
4. Responsive design (mobile-first)

## Before writing the component

Ask the user:
1. What does this component display or do?
2. What props does it receive?
3. Does it have any interactive state (toggle, open/close, loading)?
4. Where will it be used (which pages)?

## Component template structure

```jsx
export default function $ARGUMENTS({ prop1, prop2, className = '' }) {
    return (
        <div className={`... ${className}`}>
            {/* content */}
        </div>
    );
}
```

## Rules
- Accept a `className` prop for external style overrides.
- Use `useForm()` if the component contains a form.
- Use `useState` only for local UI state (open/closed, hover, etc.) — not for server data.
- Export as default function named exactly `$ARGUMENTS`.
- No hardcoded text — accept it as props.
