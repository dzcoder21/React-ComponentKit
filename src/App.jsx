
import { useState } from "react";

import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";

import "./App.css";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <main className="container">

            <header className="page-header">
                <h1>ComponentKit</h1>
                <p>Reusable React UI Component Library</p>
            </header>

            {/* Button Showcase */}
            <section className="showcase">
                <h2>Button Components</h2>

                <div className="component-box">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="danger">Delete</Button>
                    <Button variant="success">Success</Button>
                </div>

                <h3>Button Sizes</h3>

                <div className="component-box">
                    <Button size="small">Small</Button>
                    <Button size="medium">Medium</Button>
                    <Button size="large">Large</Button>
                    <Button disabled>Disabled</Button>
                </div>
            </section>

            {/* Card Showcase */}
            <section className="showcase">
                <h2>Card Components</h2>

                <div className="card-grid">
                    <Card
                        title="React Development"
                        description="Build reusable UI components using React."
                    >
                        <Button variant="primary">Learn More</Button>
                    </Card>

                    <Card
                        title="JavaScript"
                        description="Learn modern JavaScript and ES6 concepts."
                    >
                        <Button variant="success">Explore</Button>
                    </Card>

                    <Card
                        title="UI/UX Design"
                        description="Create beautiful user-friendly interfaces."
                    >
                        <Button variant="secondary">View Details</Button>
                    </Card>
                </div>
            </section>

            {/* Modal Showcase */}
            <section className="showcase">
                <h2>Modal Component</h2>

                <p>Click the button below to open the reusable modal.</p>

                <Button
                    variant="primary"
                    onClick={() => setIsModalOpen(true)}
                >
                    Open Modal
                </Button>
            </section>

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Welcome to ComponentKit"
            >
                <p>
                    This is a reusable React Modal component.
                    It supports custom content, close button,
                    overlay click and Escape key.
                </p>
            </Modal>

        </main>
    );
}

export default App;
