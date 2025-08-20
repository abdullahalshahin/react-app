import React, { Component } from 'react';

export class FooterSection extends Component {
    constructor(props) {
        super(props);

        this.state = {
            data: null
        };
    }

    render() {
        return (
            <div className='FooterSection'>
                <footer>
                    <p>This is Footer Section</p>
                </footer>
            </div>
        );
    };
};

export default FooterSection;
