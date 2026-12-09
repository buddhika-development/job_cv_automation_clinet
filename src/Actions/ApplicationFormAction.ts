import { ApplicantForm, ApplicantFormResponse, BackendResponse } from "@/types/ApplicationFormTypes"


// function related to check email valiation
const EmailValidation = (email : string) : boolean => {

    // regular expression | regex realted to email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return emailRegex.test(email)
}

// function related to check validity about phone number
const PhoneNumberValidation = (phone_number : string) => {

    // regular expression | regex relate to phon number validation
    const sriLankaPhoneRegex = /^0[7][0-2,5-8][0-9]{7}$/;
    return sriLankaPhoneRegex.test(phone_number)
}



const ApplicationFormAction = async (
    prevState: ApplicantFormResponse | null, 
    formData: FormData
): Promise<ApplicantFormResponse> => {


    try {
        const formRawData: ApplicantForm = {
            applicantName: formData.get('applicantName') as string,
            applicantEmail: formData.get('applicantEmail') as string,
            applicantContact: formData.get('applicantContact') as string,
            applicantCv: formData.get('applicantCv') as File,
            jobId: formData.get('jobId') as string
        };

        // the applicant has to choose which job the CV is for
        if (!formRawData.jobId) {
            return {
                success: false,
                message: 'Please choose the job you are applying for'
            };
        }

        // Add validation if needed
        if (!formRawData.applicantName || !formRawData.applicantEmail || 
            !formRawData.applicantContact || !formRawData.applicantCv) {
            return {
                success: false,
                message: 'Missing required fields'
            };
        }

        // validate the email address
        if (!EmailValidation(formRawData.applicantEmail)) {
            return {
                success : false,
                message : "Please enter valid details...",
                error : {
                    applicantEmail : 'Please enter valid email'
                }
            }
        }

        // validate the phone number
        if (!PhoneNumberValidation(formRawData.applicantContact)) {
            return {
                success : false,
                message : "Please enter valid details",
                error : {
                    applicantContact : 'Please enter valid phone number.'
                }
            }
        }


        // send the form data to the backend (proxied to the Flask server on port 8000, see next.config.ts)
        const response = await fetch('/api/form_data_handling', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            // the backend explains refusals, for example when applications for the job are closed
            const failure: BackendResponse | null = await response.json().catch(() => null);

            return {
                success: false,
                message: failure?.message ?? 'Server error, please try again later'
            };
        }

        const result: BackendResponse = await response.json();

        // the backend answers 200 with another message when its own validation rejects the form
        if (result.message !== 'Success') {
            return {
                success: false,
                message: result.message ?? 'Please enter valid details...'
            };
        }

        return {
            success: true,
            message: 'Form submitted successfully',
            details: result.details ?? null
        };
    } catch (err) {
        return {
            success: false,
            message: 'Something unexpected occurred'
        };
    }
}

export default ApplicationFormAction;