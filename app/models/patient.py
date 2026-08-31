from typing import Dict, Literal, Optional

from pydantic import BaseModel, Field, computed_field


class Patient(BaseModel):
    id: str
    name: str = Field(..., description="The name of the patient", examples=["John Doe"])
    city: str = Field(..., description="The city of the patient", examples=["New York"])
    age: int = Field(..., gt=0, description="The age of the patient", examples=[30])
    gender: Literal["Male", "Female"] = Field(..., description="The gender of the patient", examples=["Male"])
    height: float = Field(..., gt=0, description="The height of the patient in meters", examples=[1.75])
    weight: float = Field(..., gt=0, description="The weight of the patient in kilograms", examples=[70.0])
    blood_pressure: Dict[str, int] = Field(
        ..., description="The blood pressure of the patient", examples=[{"systolic": 120, "diastolic": 80}]
    )

    @computed_field
    @property
    def bmi(self) -> float:
        if self.weight > 0 and self.height > 0:
            return self.weight / (self.height ** 2)
        return 0.0

    @computed_field
    @property
    def verdict(self) -> str:
        if self.bmi < 18.5:
            return "Underweight"
        if 18.5 <= self.bmi < 24.9:
            return "Normal weight"
        if 25 <= self.bmi < 29.9:
            return "Overweight"
        return "Obesity"


class UpdatePatient(BaseModel):
    name: Optional[str] = Field(default=None, description="The name of the patient", examples=["John Doe"])
    city: Optional[str] = Field(default=None, description="The city of the patient", examples=["New York"])
    age: Optional[int] = Field(default=None, gt=0, description="The age of the patient", examples=[30])
    gender: Optional[Literal["Male", "Female"]] = Field(default=None, description="The gender of the patient", examples=["Male"])
    height: Optional[float] = Field(default=None, gt=0, description="The height of the patient in meters", examples=[1.75])
    weight: Optional[float] = Field(default=None, gt=0, description="The weight of the patient in kilograms", examples=[70.0])
    blood_pressure: Optional[Dict[str, int]] = Field(
        default=None, description="The blood pressure of the patient", examples=[{"systolic": 120, "diastolic": 80}]
    )
