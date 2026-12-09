import React from 'react'
import { ApplicantDetails } from '@/types/ApplicationFormTypes'
import ResultSectionCard from '../ui/ResultSectionCard'

// ---- helpers --------------------------------------------------------------

// CV links are free text ("github.com/name"), only http(s) links are turned into clickable links
const toSafeUrl = (value : string) : string | null => {
  const trimmed = value.trim()
  if (!trimmed) return null

  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

// text shown for a link: no protocol, no trailing slash
const toLinkLabel = (value : string) : string => value.trim().replace(/^https?:\/\//i, '').replace(/\/$/, '')

const getInitials = (name : string | null) : string => {
  if (!name) return '?'
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join('')
}

const Chip = ({ children } : { children : React.ReactNode }) => (
  <span className='inline-block rounded-full bg-zinc-800 border-[1px] border-zinc-700 px-2.5 py-[2px] text-[12px] text-zinc-300'>
    {children}
  </span>
)

const ExternalLink = ({ value } : { value : string }) => {
  const url = toSafeUrl(value)

  if (!url) {
    return <span className='break-all'>{value}</span>
  }

  return (
    <a
      href={url}
      target='_blank'
      rel='noopener noreferrer'
      className='text-green-400 hover:text-green-300 underline underline-offset-2 break-all'
    >
      {toLinkLabel(value)}
    </a>
  )
}

const ContactItem = ({ label, children } : { label : string, children : React.ReactNode | null }) => (
  <div className='min-w-0'>
    <p className='text-[11px] uppercase tracking-wider text-zinc-500'>{label}</p>
    <div className='text-[14px] text-zinc-100'>
      {children ?? <span className='text-zinc-500'>Not found</span>}
    </div>
  </div>
)

// ---- main view ------------------------------------------------------------

const ApplicantResultSection = ({
  details,
  onReset
} : {
  details : ApplicantDetails,
  onReset : () => void
}) => {

  const education = details.applicant_education_experience
  const experience = details.applicant_job_experience
  const projects = details.projects
  const otherLinks = details.other_links
  const skills = details.skills ?? []

  return (
    // data-view lets the page widen the card while this view is shown
    <div data-view='result' className='flex flex-col gap-4 text-zinc-100'>

      {/* applicant summary */}
      <div className='flex items-center gap-4'>
        <div className='h-14 w-14 shrink-0 rounded-full bg-green-800/60 border-[1px] border-green-600 flex items-center justify-center text-lg font-semibold'>
          {getInitials(details.applicant_name)}
        </div>
        <div className='min-w-0'>
          <h2 className='text-xl font-semibold break-words'>{details.applicant_name ?? 'Name not found'}</h2>
          <span className='inline-block mt-1 text-[12px] rounded-full bg-green-200/15 border-[1px] border-green-400/30 text-green-200 px-2.5 py-[1px]'>
            Application received
          </span>
        </div>
      </div>

      <p className='text-[13px] text-zinc-400'>
        This is what we read from your CV. These details are saved with your application.
      </p>

      {/* contact details */}
      <ResultSectionCard title='Contact'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3'>
          <ContactItem label='Email'>
            {details.applicant_email_address && (
              <a href={`mailto:${details.applicant_email_address}`} className='text-green-400 hover:text-green-300 break-all'>
                {details.applicant_email_address}
              </a>
            )}
          </ContactItem>
          <ContactItem label='Phone'>{details.applicant_contact_number}</ContactItem>
          <ContactItem label='LinkedIn'>
            {details.applicant_linkedin_profile && <ExternalLink value={details.applicant_linkedin_profile} />}
          </ContactItem>
          <ContactItem label='GitHub'>
            {details.applicant_github_profile && <ExternalLink value={details.applicant_github_profile} />}
          </ContactItem>
        </div>
      </ResultSectionCard>

      {/* education */}
      <ResultSectionCard title='Education' count={education.length}>
        <ul className='flex flex-col divide-y divide-zinc-700/60'>
          {
            education.map((item, index) => (
              <li key={index} className='py-2 first:pt-0 last:pb-0 flex flex-wrap items-start justify-between gap-x-4 gap-y-1'>
                <div className='min-w-0'>
                  <p className='text-[14px] font-medium'>{item.educational_qualification ?? 'Qualification not stated'}</p>
                  {item.educational_institute && <p className='text-[13px] text-zinc-400'>{item.educational_institute}</p>}
                </div>
                {item.year && <Chip>{item.year}</Chip>}
              </li>
            ))
          }
        </ul>
      </ResultSectionCard>

      {/* work experience */}
      <ResultSectionCard title='Experience' count={experience.length}>
        <ul className='flex flex-col divide-y divide-zinc-700/60'>
          {
            experience.map((item, index) => (
              <li key={index} className='py-2 first:pt-0 last:pb-0 flex flex-wrap items-start justify-between gap-x-4 gap-y-1'>
                <div className='min-w-0'>
                  <p className='text-[14px] font-medium'>{item.position_worked ?? 'Position not stated'}</p>
                  {item.company_name && <p className='text-[13px] text-zinc-400'>{item.company_name}</p>}
                </div>
                {item.working_duration && <Chip>{item.working_duration}</Chip>}
                {item.responsibilities && (
                  <p className='basis-full text-[13px] text-zinc-400 whitespace-pre-line'>{item.responsibilities}</p>
                )}
              </li>
            ))
          }
        </ul>
      </ResultSectionCard>

      {/* skills */}
      <ResultSectionCard title='Skills' count={skills.length}>
        <div className='flex flex-wrap gap-1.5'>
          {skills.map((skill, index) => <Chip key={index}>{skill}</Chip>)}
        </div>
      </ResultSectionCard>

      {/* projects */}
      <ResultSectionCard title='Projects' count={projects.length}>
        <ul className='flex flex-col gap-3'>
          {
            projects.map((item, index) => (
              <li key={index} className='rounded-lg border-[1px] border-zinc-700/70 bg-zinc-900/60 p-3'>
                <p className='text-[14px] font-medium'>{item.project_name ?? 'Untitled project'}</p>
                {item.project_description && (
                  <p className='mt-1 text-[13px] text-zinc-400 whitespace-pre-line'>{item.project_description}</p>
                )}

                {item.used_technological_stack.length > 0 && (
                  <div className='mt-2 flex flex-wrap gap-1.5'>
                    {item.used_technological_stack.map((tech, techIndex) => <Chip key={techIndex}>{tech}</Chip>)}
                  </div>
                )}

                {item.related_links.length > 0 && (
                  <div className='mt-2 flex flex-col gap-0.5 text-[13px]'>
                    {item.related_links.map((link, linkIndex) => <ExternalLink key={linkIndex} value={link} />)}
                  </div>
                )}
              </li>
            ))
          }
        </ul>
      </ResultSectionCard>

      {/* other links */}
      <ResultSectionCard title='Other links' count={otherLinks.length}>
        <div className='flex flex-col gap-1 text-[13px]'>
          {otherLinks.map((link, index) => <ExternalLink key={index} value={link} />)}
        </div>
      </ResultSectionCard>

      <button type='button' onClick={onReset} className='submit-btn'>
        <p>Submit another CV</p>
      </button>
    </div>
  )
}

export default ApplicantResultSection
