from typing import Any, Dict, Literal, Optional

from pydantic import BaseModel, Field


class PatientCreate(BaseModel):
    id: str
    name: str = Field(..., description="The name of the patient", examples=["John Doe"])
    city: str = Field(..., description="The city of the patient", examples=["New York"])
    age: int = Field(..., gt=0)
    gender: Literal["Male", "Female"] = Field(...)
    height: float = Field(..., gt=0)
    weight: float = Field(..., gt=0)
    blood_pressure: Dict[str, int] = Field(..., examples=[{"systolic": 120, "diastolic": 80}])


class PatientUpdate(BaseModel):
    name: Optional[str] = None
    city: Optional[str] = None
    age: Optional[int] = Field(default=None, gt=0)
    gender: Optional[Literal["Male", "Female"]] = None
    height: Optional[float] = Field(default=None, gt=0)
    weight: Optional[float] = Field(default=None, gt=0)
    blood_pressure: Optional[Dict[str, int]] = None


class MessageResponse(BaseModel):
    message: str


class HealthResponse(BaseModel):
    status: str
    app_version: str
