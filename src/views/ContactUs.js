import React, { Component } from 'react'
import AxiosConfig from '../utils/AxiosConfig';
import Helpers from '../utils/Helpers';
import MainHeaderNavbar from './components/MainHeaderNavbar';
import FooterSection from './components/FooterSection';

export class ContactUs extends Component {
    constructor(props) {
        super(props);

        this.state = {
            data: {
                contact_us_info: {
                    contact_us_message: "",
                    contact_number_1: "",
                    contact_number_2: "",
                    email: "",
                    office_address: "",
                    office_time: "",
                    submitted_url: ""
                }
            }
        };
    }

    componentDidMount() {
        let title = "Contact Us | React App";
        let meta_description = "Contact Us Description";

        Helpers.updateHeadComponentDidMount(title, meta_description);

        AxiosConfig.get('/api/contact-us')
            .then(response => {
                this.setState({ data: response.data.result });
            })
            .catch(error => {
                console.error('Error fetching contact us data:', error);
            });
    }

    componentWillUnmount() {
        Helpers.updateHeadComponentWillUnmount();
    }

    render() {
        const { contact_us_info } = this.state.data;

        return (
            <div className='ContactUs'>
                <MainHeaderNavbar />

                <main>
                    <h2>Contact Us</h2>
                    <p>Contact Message: {contact_us_info.contact_us_message}</p>
                    <p>Contact Number 1: {contact_us_info.contact_number_1}</p>
                    <p>Contact Number 2: {contact_us_info.contact_number_2}</p>
                    <p>Email: {contact_us_info.email}</p>
                    <p>Office Address: {contact_us_info.office_address}</p>
                    <p>Office Time: {contact_us_info.office_time}</p>
                    <p>Submitted URL: {contact_us_info.contact_form_submitted_url}</p>
                </main>
                
                <FooterSection />
            </div>
        );
    };
};

export default ContactUs;
