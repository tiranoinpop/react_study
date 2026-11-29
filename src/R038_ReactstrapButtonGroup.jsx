import React, { Component } from 'react';
import { Button, ButtonGroup } from 'reactstrap';

// 예제 38 : ButtonGroup - 비슷한 버튼들을 한 덩어리로 붙여서 관리
class R038_ReactstrapButtonGroup extends Component {
    render() {
        return (
            <ButtonGroup>
                <Button color="secondary">왼쪽</Button>
                <Button color="secondary">가운데</Button>
                <Button color="secondary">오른쪽</Button>
            </ButtonGroup>
        )
    }
}

export default R038_ReactstrapButtonGroup;
