import React, { Component } from 'react';
import Helpers from '../utils/Helpers';
import MainHeaderNavbar from './components/MainHeaderNavbar';

export class AboutUs extends Component {
    constructor(props) {
        super(props);

        this.state = {
            data: null
        };
    }

    componentDidMount() {
        let title = "About Us | React App";
        let meta_description = "About Us Description";

        Helpers.updateHeadComponentDidMount(title, meta_description);
    }

    componentWillUnmount() {
        Helpers.updateHeadComponentWillUnmount();
    }
    
    render() {
        return (
            <div className='AboutUs'>
                <MainHeaderNavbar />

                <main>
                    <p>This is About Us Page</p>
                </main>
            </div>
        );
    };
};

export default AboutUs;
