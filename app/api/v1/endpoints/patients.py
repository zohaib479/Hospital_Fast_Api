from typing import Any

from fastapi import APIRouter, Body, HTTPException, Path, Query
from fastapi.responses import JSONResponse

from app.models.patient import Patient, UpdatePatient
from app.services.patient_service import (
    create_patient,
    delete_patient,
    get_all_patients,
    get_patient_by_id,
    sort_patients,
    update_patient,
)

router = APIRouter(tags=["patients"])


@router.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "healthy", "app_version": "1.0.0"}


@router.get("/")
def root() -> dict[str, str]:
    return {"message": "Patient Management System API is running."}


@router.get("/about")
def about() -> dict[str, str]:
    return {"message": "This is a Patient Management System API built with FastAPI."}


@router.get("/view")
def view() -> dict[str, Any]:
    return get_all_patients()


@router.get("/view/{patient_id}")
def view_patient(
    patient_id: str = Path(..., description="The ID of the patient to retrieve", examples=["P001"]),
) -> dict[str, Any]:
    return get_patient_by_id(patient_id)


@router.get("/sort")
def sort_patients_route(
    sort_by: str = Query(..., description="The field to sort patients by", examples=["age"]),
    order: str = Query("asc", description="The order of sorting: 'asc' or 'desc'", examples=["asc"]),
) -> list[tuple[str, dict[str, Any]]]:
    return sort_patients(sort_by, order)


@router.post("/patient")
def add_patient(patient: Patient) -> JSONResponse:
    create_patient(patient.id, patient.model_dump(exclude={"id"}, by_alias=False))
    return JSONResponse(status_code=201, content={"message": "Patient added successfully"})


@router.patch("/patient/{patient_id}")
def update_patient_route(patient_id: str, patient: UpdatePatient) -> JSONResponse:
    update_data = patient.model_dump(exclude_unset=True)
    update_patient(patient_id, update_data)
    return JSONResponse(status_code=200, content={"message": "Patient updated successfully"})


@router.delete("/delete/{patient_id}")
def delete_patient_route(patient_id: str) -> JSONResponse:
    delete_patient(patient_id)
    return JSONResponse(status_code=200, content={"message": "Patient deleted successfully"})
