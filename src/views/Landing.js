import React, { Component } from 'react'
import Helpers from '../utils/Helpers';
import MainHeaderNavbar from './components/MainHeaderNavbar';
import FooterSection from './components/FooterSection';

export class Landing extends Component {
    constructor(props) {
        super(props);

        this.state = {
            data: null
        };
    }

    componentDidMount() {
        let title = "React App";
        let meta_description = "React App Description";

        Helpers.updateHeadComponentDidMount(title, meta_description);
    }

    componentWillUnmount() {
        Helpers.updateHeadComponentWillUnmount();
    }
    
    render() {
        return (
            <div className='Landing'>
                <MainHeaderNavbar />

                <main>
                    <p>This is Landing Page</p>
                </main>

                <FooterSection />
            </div>
        );
    };
};

export default Landing;
