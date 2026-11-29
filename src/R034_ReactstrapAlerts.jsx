import React, { Component } from 'react';
import { Alert, UncontrolledAlert } from 'reactstrap';    // 컴포넌트 이름은 대문자로 시작

// 예제 34 : Alert - 알림 상자 (color 로 용도별 색)
class R034_ReactstrapAlerts extends Component {
    render() {
        return (
            <div>
                <Alert color="light">
                    기본 Alert (color="light")
                </Alert>
                <Alert color="primary">
                    primary : 일반 안내
                </Alert>
                <Alert color="danger">
                    danger : 오류, 위험
                </Alert>
                <UncontrolledAlert color="warning">
                    UncontrolledAlert : 오른쪽 X 로 닫을 수 있다 (열림/닫힘을 스스로 관리)
                </UncontrolledAlert>
            </div>
        )
    }
}

export default R034_ReactstrapAlerts;
