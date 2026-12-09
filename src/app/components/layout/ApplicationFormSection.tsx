"use client"

import React, { useActionState, useState } from 'react'
import ApplicationFormAction from '@/Actions/ApplicationFormAction'
import { ApplicantFormResponse } from '@/types/ApplicationFormTypes'
import ApplicantResultSection from './ApplicantResultSection'
import {Spinner} from "@heroui/spinner";

const ApplicationForm = ({ onReset } : { onReset : () => void }) => {

  const initialState : ApplicantFormResponse = {
    success : false,
    message : ''
  }

  const [state, formSubmitssionAction, isLoading] = useActionState(ApplicationFormAction,initialState,)

  // the CV was analyzed, show what the system extracted instead of the form
  if (state?.success && state.details) {
    return <ApplicantResultSection details={state.details} onReset={onReset} />
  }

  return (
    <div>
      <form action={formSubmitssionAction}>

        {/* applicant full name input */}
        <div className="input-section">
          <label htmlFor="applicantName">Full Name</label>
          <input type="text" name='applicantName' />
        </div>

        {/* applicant email address */}
        <div className="input-section">
          <label htmlFor="applicantEmail">Email Address</label>
          <input type="email" name='applicantEmail' placeholder='example@example.com'/>
          {
            state?.error?.applicantEmail && (
              <p className='error-message'>{state.error.applicantEmail}</p>
            )
          }
        </div>

        {/* applicant contact number */}
        <div className="input-section">
          <label htmlFor="applicantContact">Contact Number</label>
          <input type="text" name='applicantContact' placeholder='07----------' />
          {
            state?.error?.applicantContact && (
              <p className='error-message'>{state.error.applicantContact}</p>
            )
          }
        </div>

        {/* applicant resume */}
        <div className="input-section">
          <label htmlFor="applicantCv">Resume | CV</label>
          <input type="file" name='applicantCv' />
        </div>

        <button
          type='submit'
          className='submit-btn'
          disabled={isLoading}
        >{
          isLoading ? (
            <p>processing....</p>
          )
          :(
            <p>Apply</p>
          )
        }</button>

        {/* the analysis takes a while, tell the applicant to wait */}
        {
          isLoading && (
            <p className='mt-2 text-[12px] text-zinc-400 text-center'>Reading your CV, this can take up to a minute...</p>
          )
        }

      </form>

      {/* success message section, shown when the CV was saved but nothing could be extracted */}
      {
        state?.success && (
          <>
            <p className='success-message-section'>{state.message}</p>
            <p className='mt-2 text-[12px] text-zinc-400 text-center'>
              We could not read the details from your CV automatically, but your application was received.
            </p>
          </>
        )
      }

      {/* error message section */}
      {
        !state?.success && state?.message && (
          <p className='error-message-section'>{state.message}</p>
        )
      }

    </div>
  )
}

// a new key remounts the form, which clears the result and the form state
const ApplicationFormSection = () => {

  const [formKey, setFormKey] = useState(0)

  return <ApplicationForm key={formKey} onReset={() => setFormKey(key => key + 1)} />
}

export default ApplicationFormSection
