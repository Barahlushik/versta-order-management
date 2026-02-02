
### Создание заказа
Форма создания нового заказа с обязательными полями:
- Город отправителя 
- Адрес отправителя
- Город получателя
- Адрес получателя
- Вес груза
- Дата забора груза (не ранее текущей даты)

Подсказки во время ввода адресов - интеграция с https://dadata.ru/ 

### Список заказов
- Отображение всех созданных заказов
- Автоматически сгенерированный GUID заказа на стороне БД

### Детали заказа
- Просмотр заказа в режиме чтения
- Открывается по клику на заказ в списке

---

## Используемые технологии

### Backend
- **ASP.NET 9**
- **Entity Framework Core**
- **PostgreSQL**
- REST API

### Frontend
- **React.JS**

### Инфраструктура
- **Docker**
- **Docker Compose**

---

## Запуск проекта

### Предварительные требования
Убедитесь, что у вас установлены:
- Docker
- Docker Compose

---

### Запуск

   ```bash
   git clone https://github.com/Barahlushik/versta-order-management.git
   cd versta-order-management
   docker-compose up --build

### Доступные сервисы
Frontend - http://localhost:5173
Swagger - http://localhost:8080
PgWeb (просмотр бд) - http://localhost:8081 
PostgreSQL - localhost:5432
