from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Разрешаем запросы с фронтенда (Vite/React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Или ["http://localhost:5173"] — для безопасности
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Модель запроса
class CalcRequest(BaseModel):
    a: float
    b: float
    operation: str

@app.post("/calculate")
def calculate(data: CalcRequest):
    try:
        if data.operation == "+":
            result = data.a + data.b
        elif data.operation == "-":
            result = data.a - data.b
        elif data.operation == "*":
            result = data.a * data.b
        elif data.operation == "/":
            if data.b == 0:
                return {"error": "Деление на ноль"}
            result = data.a / data.b
        else:
            return {"error": "Неверная операция"}
        return {"result": result}
    except Exception as e:
        return {"error": str(e)}
