import React, { Component } from 'react';
import { Card, CardImg, CardText, CardBody, CardTitle, CardSubtitle, Button } from 'reactstrap';
import reactLogo from './assets/react.svg';

// 예제 40 : Card - 이미지, 제목, 부제목, 내용, 버튼을 한 세트로 묶는다
// 데이터 배열을 map() 으로 돌리면 같은 모양의 카드 목록이 된다 (예제 33)
const cards = [
    { id: 1, title: 'Card 1', subtitle: '부제목 1', text: '카드 단위로 콘텐츠를 묶는다.' },
    { id: 2, title: 'Card 2', subtitle: '부제목 2', text: 'map() 으로 반복 출력한다.' },
    { id: 3, title: 'Card 3', subtitle: '부제목 3', text: '정형화된 목록이 만들어진다.' },
];

class R040_ReactstrapCard extends Component {
    render() {
        return (
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {cards.map((card) => (
                    <Card key={card.id} style={{ width: '14rem' }}>
                        <CardImg top src={reactLogo} alt="React 로고" style={{ height: '80px', padding: '12px' }} />
                        <CardBody>
                            <CardTitle tag="h5">{card.title}</CardTitle>
                            <CardSubtitle tag="h6" className="mb-2 text-muted">{card.subtitle}</CardSubtitle>
                            <CardText>{card.text}</CardText>
                            <Button color="primary">자세히</Button>
                        </CardBody>
                    </Card>
                ))}
            </div>
        )
    }
}

export default R040_ReactstrapCard;
