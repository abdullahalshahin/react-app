import React, { Component } from 'react'
import { Link } from 'react-router-dom';

export class MainHeaderNavbar extends Component {
    constructor(props) {
        super(props);

        this.state = {
            data: null
        };
    }

    render() {
        return (
            <div className='MainHeaderNavbar'>
                <Link to={'/'}>Home</Link>
                <Link to={'/about-us'}>About</Link>
                <Link to={'/contact-us'}>Contact</Link>
                <Link to={'/faq'}>FAQ</Link>
            </div>
        );
    };
}

export default MainHeaderNavbar;
