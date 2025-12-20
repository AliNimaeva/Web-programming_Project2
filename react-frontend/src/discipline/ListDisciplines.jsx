import React from 'react';
import Discipline from './Discipline';
import http from "../../http-common";

class ListDisciplines extends React.Component {
    state = {
        disciplines: [],
        isLoading: true
    };

    componentDidMount() {
        console.log("1. Компонент монтируется");
        console.log("2. Делаем запрос к:", "/listDisciplines");
        
        http
            .get("/listDisciplines")
            .then(response => {
                console.log("3. Ответ получен:", response);
                console.log("4. Данные response.data:", response.data);
                console.log("5. Тип response.data:", typeof response.data);
                console.log("6. Является ли массивом:", Array.isArray(response.data));
                
                // Проверьте структуру данных
                if (response.data && Array.isArray(response.data)) {
                    console.log("7. Количество элементов:", response.data.length);
                    if (response.data.length > 0) {
                        console.log("8. Первый элемент:", response.data[0]);
                        console.log("9. ID первого элемента:", response.data[0].id);
                        console.log("10. Name первого элемента:", response.data[0].name);
                    }
                }
                
                this.setState({ 
                    disciplines: response.data || [], // защита от undefined
                    isLoading: false 
                });
            })
            .catch(e => {
                console.error("Ошибка при загрузке:", e);
                console.error("Детали ошибки:", e.response ? e.response.data : e.message);
                this.setState({ isLoading: false });
            });
    }

    render() {
        const { disciplines, isLoading } = this.state;
        
        console.log("render вызван, isLoading:", isLoading);
        console.log("disciplines в render:", disciplines);
        console.log("disciplines.length:", disciplines.length);

        if (isLoading) {
            console.log("Показываем: Подождите, идёт загрузка данных...");
            return <div>Подождите, идёт загрузка данных...</div>;
        }

        console.log("Загрузка завершена, дисциплин:", disciplines.length);

        if (disciplines.length === 0) {
            console.log("Показываем: Нет доступных дисциплин");
            return <div>Нет доступных дисциплин</div>;
        }

        const list = disciplines.map((discipline, index) => {
            console.log(`Дисциплина ${index}:`, discipline);
            return (
                <Discipline 
                    key={discipline.id} 
                    id={discipline.id} 
                    content={discipline.name} 
                />
            );
        });

        console.log("Показываем список дисциплин");
        return <div>{list}</div>;
    }
}

export default ListDisciplines;