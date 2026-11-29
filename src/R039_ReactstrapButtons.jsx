import React, { Component } from 'react';
import { Button } from 'reactstrap';

// 예제 39 : Button - color 에 약속된 문자열을 넣으면 용도에 맞는 스타일이 된다
class R039_ReactstrapButtons extends Component {
    render() {
        return (
            <div>
                <Button color="primary">primary</Button>{' '}
                <Button color="secondary">secondary</Button>{' '}
                <Button color="success">success</Button>{' '}
                <Button color="info">info</Button>{' '}
                <Button color="warning">warning</Button>{' '}
                <Button color="danger">danger</Button>{' '}
                <Button color="link">link</Button>
                <br/><br/>
                <Button color="primary" outline>outline</Button>{' '}
                <Button color="primary" size="lg">size="lg"</Button>{' '}
                <Button color="primary" size="sm">size="sm"</Button>{' '}
                <Button color="primary" disabled>disabled</Button>
            </div>
        )
    }
}

export default R039_ReactstrapButtons;
