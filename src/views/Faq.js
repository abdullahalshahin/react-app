import React, { Component } from 'react'
import Helpers from '../utils/Helpers';
import MainHeaderNavbar from './components/MainHeaderNavbar';
import FooterSection from './components/FooterSection';

export class Faq extends Component {
    constructor(props) {
        super(props);

        this.state = {
            data: null
        };
    }

    componentDidMount() {
        let title = "FAQ | React App";
        let meta_description = "FAQ Meta Description";

        Helpers.updateHeadComponentDidMount(title, meta_description);
    }

    componentWillUnmount() {
        Helpers.updateHeadComponentWillUnmount();
    }

    render() {
        return (
            <div className='Faq'>
                <MainHeaderNavbar />

                <main>
                    <p>This is FAQ Page</p>
                </main>

                <FooterSection />
            </div>
        );
    };
};

export default Faq;
