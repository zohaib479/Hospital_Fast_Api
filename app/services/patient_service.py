from typing import Any

from fastapi import HTTPException

from app.core.data_store import load_data, save_data


def get_all_patients() -> dict[str, Any]:
    return load_data()


def get_patient_by_id(patient_id: str) -> dict[str, Any]:
    data = load_data()
    if patient_id not in data:
        raise HTTPException(status_code=404, detail="Patient not found")
    return data[patient_id]


def create_patient(patient_id: str, patient_data: dict[str, Any]) -> None:
    data = load_data()
    if patient_id in data:
        raise HTTPException(status_code=400, detail="Patient with this ID already exists")
    data[patient_id] = patient_data
    save_data(data)


def update_patient(patient_id: str, update_data: dict[str, Any]) -> None:
    data = load_data()
    if patient_id not in data:
        raise HTTPException(status_code=404, detail="Patient not found")

    existing = data[patient_id]
    for key, value in update_data.items():
        if value is not None:
            existing[key] = value

    save_data(data)


def delete_patient(patient_id: str) -> None:
    data = load_data()
    if patient_id not in data:
        raise HTTPException(status_code=404, detail="Patient not found")
    del data[patient_id]
    save_data(data)


def sort_patients(sort_by: str, order: str) -> list[tuple[str, dict[str, Any]]]:
    data = load_data()
    valid_sort_fields = ["age", "weight", "height"]
    if sort_by not in valid_sort_fields:
        raise HTTPException(status_code=400, detail=f"Invalid sort field: {sort_by} choose from {valid_sort_fields}")
    if order not in ["asc", "desc"]:
        raise HTTPException(status_code=400, detail="Invalid order: choose 'asc' or 'desc'")

    sort_desc = order == "desc"
    return sorted(data.items(), key=lambda item: item[1].get(sort_by, 0), reverse=sort_desc)
