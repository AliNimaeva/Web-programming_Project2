import React, { useState } from 'react';
import http from "../../http-common";
import { Navigate } from 'react-router-dom';

function AddDiscipline() {
    const [formData, setFormData] = useState({
        name: "",
        code: "",
        hours: "",
        semester: "",
        is_exam: true
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
        setError(""); // сбрасываем ошибку при изменении
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Валидация
        if (!formData.name.trim()) {
            setError("Название дисциплины обязательно");
            return;
        }

        if (!formData.code.trim()) {
            setError("Код дисциплины обязателен");
            return;
        }

        if (!formData.hours || isNaN(formData.hours)) {
            setError("Количество часов должно быть числом");
            return;
        }

        if (!formData.semester || isNaN(formData.semester)) {
            setError("Семестр должен быть числом");
            return;
        }

        const data = {
            name: formData.name,
            code: formData.code,
            hours: parseInt(formData.hours),
            semester: parseInt(formData.semester),
            is_exam: formData.is_exam
        };

        console.log("Отправка данных:", data);

        http
            .post("/addDiscipline", data)
            .then(() => {
                setSubmitted(true);
            })
            .catch((e) => {
                console.log(e);
                if (e.response?.data?.name === 'SequelizeUniqueConstraintError') {
                    setError("Дисциплина с таким кодом уже существует. Используйте другой код.");
                } else {
                    setError("Ошибка при добавлении дисциплины");
                }
            });
    };

    return (
        !submitted ? (
            <div>
                <h2>Добавить новую дисциплину</h2>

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
                            value={formData.name}
                            placeholder="Наименование дисциплины"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            name="code"
                            value={formData.code}
                            placeholder="Код дисциплины"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            name="hours"
                            value={formData.hours}
                            placeholder="Количество часов"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            name="semester"
                            value={formData.semester}
                            placeholder="Семестр"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label>
                            <input
                                type="checkbox"
                                name="is_exam"
                                checked={formData.is_exam}
                                onChange={handleChange}
                            />
                            Экзамен
                        </label>
                    </div>

                    <input type="submit" value="Добавить" />
                </form>
            </div>
        ) : (
            <Navigate to="/listDisciplines" />
        )
    );
}

export default AddDiscipline;