-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO tasks (title, description, status) VALUES
('Learn Docker', 'Study Docker fundamentals and containerization', 'in-progress'),
('Setup Docker Compose', 'Learn how to orchestrate multi-container applications', 'in-progress'),
('Deploy Application', 'Deploy the three-tier application to production', 'pending'),
('Write Documentation', 'Create comprehensive README and guides', 'pending'),
('Test Application', 'Perform integration and security testing', 'pending');

-- Create index on status for faster queries
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
