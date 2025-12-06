import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Fingerprint } from "lucide-react";
import databaseImage from "@/assets/database.jpg";

const validationSchema = Yup.object({
  surname: Yup.string().required("Surname is required"),
  firstName: Yup.string().required("First name is required"),
  otherNames: Yup.string(),
  dob: Yup.date().required("Date of birth is required"),
  state: Yup.string().required("State of origin is required"),
  lga: Yup.string().required("LGA is required"),
  town: Yup.string().required("Town is required"),
  graduationDate: Yup.date().required("Graduation date is required"),
  course: Yup.string().required("Course of study is required"),
  certifications: Yup.string(),
  employmentDate: Yup.date().required("Date of employment is required"),
  placeOfEmployment: Yup.string().required("Place of employment is required"),
  department: Yup.string().required("Department is required"),
  nin: Yup.string()
    .required("NIN is required")
    .length(11, "NIN must be 11 digits"),
});

export default function Formpage() {
  const [yearsWorked, setYearsWorked] = useState<number | null>(null);

  const formik = useFormik({
    initialValues: {
      surname: "",
      firstName: "",
      otherNames: "",
      dob: "",
      state: "",
      lga: "",
      town: "",
      graduationDate: "",
      course: "",
      certifications: "",
      employmentDate: "",
      placeOfEmployment: "",
      department: "",
      nin: "",
      passport: null,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted:", values);
      alert("Form submitted! Check console for details.");
    },
  });

  const handleEmploymentDateChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    formik.handleChange(e);
    const date = new Date(e.target.value);
    const now = new Date();
    const diff = now.getFullYear() - date.getFullYear();
    setYearsWorked(diff >= 0 ? diff : 0);
  };



  return (
    <div
      className="min-h-screen py-10 px-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${databaseImage})` }}
    >
      <Card className="mx-auto max-w-4xl shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center text-primary">
            Re-validation Form
          </CardTitle>
          <CardDescription className="text-center">
            Please fill in your details accurately.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="surname">Surname</Label>
                  <Input
                    id="surname"
                    {...formik.getFieldProps("surname")}
                    className={cn(
                      formik.touched.surname &&
                        formik.errors.surname &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.surname && formik.errors.surname && (
                    <p className="text-xs text-red-500">
                      {formik.errors.surname}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    {...formik.getFieldProps("firstName")}
                    className={cn(
                      formik.touched.firstName &&
                        formik.errors.firstName &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.firstName && formik.errors.firstName && (
                    <p className="text-xs text-red-500">
                      {formik.errors.firstName}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="otherNames">Other Names</Label>
                  <Input
                    id="otherNames"
                    {...formik.getFieldProps("otherNames")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    {...formik.getFieldProps("dob")}
                    className={cn(
                      formik.touched.dob &&
                        formik.errors.dob &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.dob && formik.errors.dob && (
                    <p className="text-xs text-red-500">{formik.errors.dob}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="state">State of Origin</Label>
                  <Select
                    id="state"
                    {...formik.getFieldProps("state")}
                    className={cn(
                      formik.touched.state &&
                        formik.errors.state &&
                        "border-red-500"
                    )}
                  >
                    <option value="">Select State</option>
                    <option value="Abuja">Abuja</option>
                    <option value="Lagos">Lagos</option>
                    <option value="Rivers">Rivers</option>
                    {/* Add more states as needed */}
                  </Select>
                  {formik.touched.state && formik.errors.state && (
                    <p className="text-xs text-red-500">
                      {formik.errors.state}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lga">LGA</Label>
                  <Input
                    id="lga"
                    {...formik.getFieldProps("lga")}
                    className={cn(
                      formik.touched.lga &&
                        formik.errors.lga &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.lga && formik.errors.lga && (
                    <p className="text-xs text-red-500">{formik.errors.lga}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="town">Town</Label>
                  <Input
                    id="town"
                    {...formik.getFieldProps("town")}
                    className={cn(
                      formik.touched.town &&
                        formik.errors.town &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.town && formik.errors.town && (
                    <p className="text-xs text-red-500">{formik.errors.town}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Education</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="graduationDate">Date of Graduation</Label>
                  <Input
                    id="graduationDate"
                    type="date"
                    {...formik.getFieldProps("graduationDate")}
                    className={cn(
                      formik.touched.graduationDate &&
                        formik.errors.graduationDate &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.graduationDate &&
                    formik.errors.graduationDate && (
                      <p className="text-xs text-red-500">
                        {formik.errors.graduationDate}
                      </p>
                    )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course">Course of Study</Label>
                  <Input
                    id="course"
                    {...formik.getFieldProps("course")}
                    className={cn(
                      formik.touched.course &&
                        formik.errors.course &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.course && formik.errors.course && (
                    <p className="text-xs text-red-500">
                      {formik.errors.course}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="certifications">Certifications</Label>
                <Textarea
                  id="certifications"
                  {...formik.getFieldProps("certifications")}
                  placeholder="List your certifications here..."
                />
              </div>
            </div>

            {/* Employment */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">
                Employment
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employmentDate">Date of Employment</Label>
                  <Input
                    id="employmentDate"
                    type="date"
                    name="employmentDate"
                    onChange={handleEmploymentDateChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.employmentDate}
                    className={cn(
                      formik.touched.employmentDate &&
                        formik.errors.employmentDate &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.employmentDate &&
                    formik.errors.employmentDate && (
                      <p className="text-xs text-red-500">
                        {formik.errors.employmentDate}
                      </p>
                    )}
                  {yearsWorked !== null && (
                    <p className="text-sm text-green-600 font-medium">
                      Years Worked: {yearsWorked} years
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="placeOfEmployment">Place of Employment</Label>
                  <Input
                    id="placeOfEmployment"
                    {...formik.getFieldProps("placeOfEmployment")}
                    className={cn(
                      formik.touched.placeOfEmployment &&
                        formik.errors.placeOfEmployment &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.placeOfEmployment &&
                    formik.errors.placeOfEmployment && (
                      <p className="text-xs text-red-500">
                        {formik.errors.placeOfEmployment}
                      </p>
                    )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    {...formik.getFieldProps("department")}
                    className={cn(
                      formik.touched.department &&
                        formik.errors.department &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.department && formik.errors.department && (
                    <p className="text-xs text-red-500">
                      {formik.errors.department}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Uploads & Identity */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">
                Identity & Biometrics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="passport">Passport Photograph</Label>
                  <Input
                    id="passport"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      formik.setFieldValue(
                        "passport",
                        event.currentTarget.files?.[0]
                      );
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nin">NIN Number</Label>
                  <Input
                    id="nin"
                    {...formik.getFieldProps("nin")}
                    placeholder="11-digit NIN"
                    className={cn(
                      formik.touched.nin &&
                        formik.errors.nin &&
                        "border-red-500"
                    )}
                  />
                  {formik.touched.nin && formik.errors.nin && (
                    <p className="text-xs text-red-500">{formik.errors.nin}</p>
                  )}
                </div>
              </div>
              <div className="pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full md:w-auto"
                >
                  Capture Thumbprint (Mock)
                  <Fingerprint className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="pt-6">
              <Button type="submit" className="w-full text-lg" size="lg">
                Submit Re-validation
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
