//импорт styled-components для создания стилей
import styled from 'styled-components';

//создаем универсальную карточку
const Card = styled.div`
  //делаем скругленные углы
  border-radius: 30px;
  //добавляем тень карточке
  box-shadow: 4px 4px 8px rgba(226, 7, 242, 0.25);
`;

//экспортируем компонент card
export default Card;