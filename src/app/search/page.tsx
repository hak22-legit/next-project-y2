'use client';


import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'


export default function SearchPage() {
    // usePathname - catch route segement

    // after APP_URL (http://localhost:3000)
    
    // eg. http://localhost:3000/products , which pathname? pathName = products


    // useRouter (hard navigation) 
    const pathName = usePathname();
    const router = useRouter();
    // useSearchParams
    const searchParams = useSearchParams(); 


  return (
    <div>
        PathName: {pathName}
        <button className="border p-4 rounded" onClick={() => router.push('/')}>
            HomePage
        </button>
        <button className="border p-4 rounded" onClick={() => router.forward()}>
            NextPage
        </button>
        <button className="border p-4 rounded" onClick={() => router.back()}>
            Back From Previous Page
        </button>

            {/* searchparams */}
            Search Params: {searchParams.get('category')}

    </div>
  )
}
