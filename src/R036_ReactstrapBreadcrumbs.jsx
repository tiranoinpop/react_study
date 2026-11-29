import React, { Component } from 'react';
import { Breadcrumb, BreadcrumbItem } from 'reactstrap';

// 예제 36 : Breadcrumb - 현재 페이지의 위치 경로 (Home > Library > Data)
class R036_ReactstrapBreadcrumbs extends Component {
    render() {
        return (
            <div>
                <Breadcrumb>
                    <BreadcrumbItem active>Home</BreadcrumbItem>
                </Breadcrumb>
                <Breadcrumb>
                    <BreadcrumbItem><a href="#">Home</a></BreadcrumbItem>
                    <BreadcrumbItem active>Library</BreadcrumbItem>
                </Breadcrumb>
                <Breadcrumb>
                    <BreadcrumbItem><a href="#">Home</a></BreadcrumbItem>
                    <BreadcrumbItem><a href="#">Library</a></BreadcrumbItem>
                    {/* active : 현재 위치 (링크 없이 표시) */}
                    <BreadcrumbItem active>Data</BreadcrumbItem>
                </Breadcrumb>
            </div>
        )
    }
}

export default R036_ReactstrapBreadcrumbs;
