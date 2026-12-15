# ComponentKit – React UI Component Library

ComponentKit is a reusable React UI component library built using React.js and Vite. It provides customizable and reusable UI components such as Buttons, Cards, and Modals to simplify frontend development.

The project demonstrates component-based architecture, Props, React Hooks, event handling, and reusable UI design.

## 🚀 Live Demo

[View Live Application](YOUR_LIVE_DEMO_URL)

## 📸 Screenshots

Add your project screenshots here.

![ComponentKit UI Library](screenshots/componentkit-home.png)

## ✨ Features

### 1. Button Component
- Multiple variants: Primary, Secondary, Danger, Success.
- Different sizes: Small, Medium, Large.
- Disabled button support.
- Custom click event handling.

### 2. Card Component
- Reusable card layout.
- Custom title and description.
- Supports custom content using React children.
- Hover effects and responsive styling.

### 3. Modal Component
- Open and close functionality.
- Custom modal title and content.
- Close button support.
- Closes when clicking outside the modal.
- Supports Escape key to close.
- Responsive modal design.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Component-based UI development |
| Vite | Development and build tool |
| JavaScript ES6+ | Application logic |
| CSS3 | Component styling |
| React Hooks | State and side-effect management |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
componentkit-ui-library/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   └── Modal.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── screenshots/
│   └── componentkit-home.png
│
├── index.html
├── package.json
├── .gitignore
└── README.md
```

## 💻 Installation and Setup

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd componentkit-ui-library
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open in browser**

Visit:

```text
http://localhost:5173/
```

## 📖 Component Usage

### 1. Button Component

Import the Button component:

```jsx
import Button from "./components/Button";
```

Examples:

```jsx
<Button variant="primary">
    Submit
</Button>

<Button variant="danger" size="small">
    Delete
</Button>

<Button variant="success" size="large">
    Save
</Button>

<Button disabled>
    Disabled
</Button>
```

**Available Props:**

| Prop | Description | Default |
|---|---|---|
| children | Button content | Required |
| variant | Button style | primary |
| size | Button size | medium |
| disabled | Disable button | false |
| onClick | Click handler | undefined |
| type | HTML button type | button |

### 2. Card Component

Import the Card component:

```jsx
import Card from "./components/Card";
```

Example:

```jsx
<Card
    title="React Development"
    description="Learn reusable React components."
>
    <Button variant="primary">
        Learn More
    </Button>
</Card>
```

**Available Props:**

| Prop | Description |
|---|---|
| title | Card heading |
| description | Card description |
| children | Custom card content |

### 3. Modal Component

Import the Modal component:

```jsx
import Modal from "./components/Modal";
```

Example:

```jsx
import { useState } from "react";

function Example() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>
                Open Modal
            </Button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Welcome"
            >
                <p>
                    This is a reusable React Modal component.
                </p>
            </Modal>
        </>
    );
}
```

**Available Props:**

| Prop | Description |
|---|---|
| isOpen | Controls modal visibility |
| onClose | Handles modal closing |
| title | Modal heading |
| children | Custom modal content |

## ⚛️ React Concepts Implemented

- Functional Components
- Props and Children
- State Management using `useState`
- Side Effects using `useEffect`
- Event Handling
- Conditional Rendering
- Reusable Component Architecture
- Component Styling and Responsive Design

## 🧠 Key Learning Outcomes

Through this project, I learned:

- Building reusable React components.
- Passing data using Props.
- Managing component state using React Hooks.
- Handling click and keyboard events.
- Implementing modal open and close functionality.
- Creating customizable UI components.
- Understanding component reusability.
- Organizing a React project professionally.
- Documenting component usage with examples.

## 🔮 Future Improvements

- Add more reusable components such as Input, Navbar and Dropdown.
- Add dark mode support.
- Add more button and card variants.
- Improve accessibility and keyboard navigation.
- Publish the component library as an npm package.

## 👨‍💻 Author

**Siddhant Kumar**

GitHub: https://github.com/dzcoder21

---

⭐ If you like this project, feel free to explore the repository!

**Built with ❤️ using React.js and Vite.**