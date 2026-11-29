import React, { Component } from 'react';
import { Badge, Button } from 'reactstrap';

// 예제 35 : Badge - 부모 요소에 숫자나 짧은 문자열을 덧붙여 표시
class R035_ReactstrapBadge extends Component {
    render() {
        return (
            <div>
                <Button color="light" outline>
                    알림 <Badge color="dark">4</Badge>
                </Button>
                {' '}
                <Badge color="danger" pill>pill : 둥근 모양</Badge>
                {' '}
                <Badge color="success">NEW</Badge>
            </div>
        )
    }
}

export default R035_ReactstrapBadge;
