import React, { Component } from 'react';
import { ButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';

// 예제 37 : ButtonDropdown - 대표 버튼을 누르면 하위 메뉴 목록이 열린다
// 열림/닫힘 여부는 state 로 직접 관리한다
class R037_ReactstrapButtonDropdown extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dropdownOpen: false,
        }
    }

    toggle = () => {
        this.setState({ dropdownOpen: !this.state.dropdownOpen });   // 열려 있으면 닫고, 닫혀 있으면 연다
    }

    render() {
        return (
            <ButtonDropdown isOpen={this.state.dropdownOpen} toggle={this.toggle}>
                <DropdownToggle caret>
                    버튼 Dropdown
                </DropdownToggle>
                <DropdownMenu>
                    <DropdownItem header>헤더</DropdownItem>
                    <DropdownItem disabled>비활성화 버튼</DropdownItem>
                    <DropdownItem>버튼 1</DropdownItem>
                    <DropdownItem divider />
                    <DropdownItem>버튼 2</DropdownItem>
                </DropdownMenu>
            </ButtonDropdown>
        )
    }
}

export default R037_ReactstrapButtonDropdown;
