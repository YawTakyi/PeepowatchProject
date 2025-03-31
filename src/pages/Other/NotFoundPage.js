import React from 'react'
import Message from '../../components/Message'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <div className="not-found">
            <h1>404 - Page Not Found</h1>
            <p>Sorry, the page you are looking for does not exist.</p>
            <Link to="/">Go to Home</Link>
        </div>
    );
};

export default NotFoundPage