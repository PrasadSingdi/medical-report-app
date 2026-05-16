// Models for Medical Report Application

export interface PatientInfo {
  id?: string;
  ownerType?: 'PATIENT' | 'HOSPITAL';
  firstName: string;
  middleName?: string;
  lastName: string;
  patientType: 'Mr.' | 'Miss' | 'Mrs' | 'Other';
  age: string;
  gender: 'M' | 'F' | 'Other';
  mobileNumber?: string;
  vialId: string;
  refDoctor: string;
  clientName: string;
  clientCode: string;
  collectedOn: Date;
  registeredOn: Date;
  reportedOn: Date;
  sampleType: string;
  reqNo: string;
}

export interface BiologicalReferenceInterval {
  min: string;
  max: string;
  unit: string;
  isGenderSpecific?: boolean;
  maleMin?: string;
  maleMax?: string;
  femaleMin?: string;
  femaleMax?: string;
  applicableGender?: 'M' | 'F' | 'Both'; // specify which gender(s) this test applies to
}

export interface SubTest {
  id: string;
  name: string;
  method: string;
  observedValue: string;
  unit: string;
  biologicalReferenceInterval: BiologicalReferenceInterval;
}

export interface Test {
  id: string;
  name: string;
  category: string;
  method?: string;
  unit?: string;
  biologicalReferenceInterval?: BiologicalReferenceInterval;
  subTests: SubTest[];
}

export interface MedicalReport {
  id: string;
  patientInfo: PatientInfo;
  tests: Test[];
  comments?: string;
  createdDate: Date;
}

export interface Laboratory {
  companyName: string;
  companyLogo?: string;
  address: string;
  phoneNumber: string;
  email: string;
  labManagerName: string;
  labManagerTitle: string;
  labManagerCode: string;
  mdName: string;
  mdTitle: string;
  mdCode: string;
}
