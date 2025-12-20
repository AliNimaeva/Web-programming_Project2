import React, { useState, useEffect } from 'react';
import http from "../../http-common";
import { Navigate, useParams } from 'react-router-dom';

function DisciplineData() {
    const { id } = useParams();
    const [discipline, setDiscipline] = useState({
        id: id,
        name: "",
        code: "",
        hours: "",
        semester: "",
        is_exam: true
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) {
            return;
        }

        function getDiscipline() {
            http.get("/discipline/" + id)
                .then(response => {
                    console.log("Получены данные дисциплины:", response.data);
                    setDiscipline({
                        id: id,
                        name: response.data.name || "",
                        code: response.data.code || "",
                        hours: response.data.hours || "",
                        semester: response.data.semester || "",
                        is_exam: response.data.is_exam !== undefined ? response.data.is_exam : true
                    });
                })
                .catch(e => {
                    console.log(e);
                    setError("Ошибка загрузки данных дисциплины");
                });
        }

        getDiscipline();
    }, [id]);

    function handleChange(event) {
        const { name, value, type, checked } = event.target;
        setDiscipline({
            ...discipline,
            [name]: type === 'checkbox' ? checked : value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        // Валидация
        if (!discipline.name.trim()) {
            setError("Название дисциплины обязательно");
            return;
        }

        if (!discipline.code.trim()) {
            setError("Код дисциплины обязателен");
            return;
        }

        if (!discipline.hours || isNaN(discipline.hours)) {
            setError("Количество часов должно быть числом");
            return;
        }

        if (!discipline.semester || isNaN(discipline.semester)) {
            setError("Семестр должен быть числом");
            return;
        }

        const data = {
            name: discipline.name,
            code: discipline.code,
            hours: parseInt(discipline.hours),
            semester: parseInt(discipline.semester),
            is_exam: discipline.is_exam
        };

        console.log("Обновление дисциплины:", data);

        http
            .post("/updateDiscipline/" + discipline.id, data)
            .then(() => {
                setSubmitted(true);
            })
            .catch(e => {
                console.log(e);
                setError("Ошибка обновления дисциплины");
            });
    }

    function deleteDiscipline() {
        if (window.confirm("Вы уверены, что хотите удалить эту дисциплину?")) {
            http
                .post("/deleteDiscipline/" + discipline.id)
                .then(() => {
                    setSubmitted(true);
                })
                .catch(e => {
                    console.log(e);
                    setError("Ошибка удаления дисциплины");
                });
        }
    }

    return (
        !submitted ? (
            <div>
                <h2>Редактирование дисциплины</h2>

                {error && (
                    <div style={{ color: 'red', padding: '10px', background: '#ffe6e6', marginBottom: '15px' }}>
                        <strong>Ошибка:</strong> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div>
                        <input
                            type="text"
                            name="name"
                            value={discipline.name}
                            placeholder="Наименование дисциплины"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            name="code"
                            value={discipline.code}
                            placeholder="Код дисциплины"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            name="hours"
                            value={discipline.hours}
                            placeholder="Количество часов"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            name="semester"
                            value={discipline.semester}
                            placeholder="Семестр"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>
                            <input
                                type="checkbox"
                                name="is_exam"
                                checked={discipline.is_exam}
                                onChange={handleChange}
                            />
                            Экзамен
                        </label>
                    </div>

                    <input type="submit" value="Обновить" />
                </form>
                <button onClick={deleteDiscipline}>Удалить</button>
            </div>
        ) : (
            <Navigate to="/listDisciplines" />
        )
    );
}

export default DisciplineData;