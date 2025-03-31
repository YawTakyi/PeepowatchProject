import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

const LinkContainer = ({ to = '/', children }) => {
    const location = useLocation();
    return (
        <Link to={to} className={location.pathname === to ? 'active' : ''}>
            {children}
        </Link>
    );
};

LinkContainer.propTypes = {
    to: PropTypes.string,
    children: PropTypes.node.isRequired
};

export default LinkContainer;
