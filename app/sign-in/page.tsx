import { SignIn } from '@stackframe/stack'
import React from 'react'
import Link from 'next/link'

// 1. Change to an async function
export default async function SigninPage() {
  return (
    // 2. Fixed your typos: linear-to-br, purple-50, and purple-100
    <div className='min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 to-purple-100'>
        <div className='max-w-md w-full space-y-8 '>
          <SignIn/>
          <div className="mt-12 mb-6"> 
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-purple-600 transition-colors group"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="transition-transform group-hover:-translate-x-1"
              >
                <path d="m15 18-6-6 6-6"/>
              </svg>
              Back Home
            </Link>
          </div>
        </div>
    </div>
  )
}