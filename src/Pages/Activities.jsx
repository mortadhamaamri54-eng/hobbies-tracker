import React, { useContext } from 'react'
import { ActivityContext } from '../Context/ActivityContext'
import ActivityForm from '../components/ActivityForm'
import ActivityCard from '../components/ActivityCard'
export default function Activities(){
    const {activities,deleteActivity}=useContext(ActivityContext)
    return(
        <div className='p-6 bg-gray-100 min-h-screen'>
            <h1 className='p-6 bg-gray-100 min-h-screen'>
                Mes Activités
            </h1>
        <ActivityForm />
        <div className='mt-6'>
        {activities.length ===0 ?(
            <p className='text-gray-500 text-center'>
                Aucune activité ajoutée pour le moment
            </p>
            ):(
                activities.map((activity)=>(
                    <ActivityCard key={activity.id} activity={activity} onDelete={deleteActivity} />
                ))


            
            )

        }
        </div>
        </div>
    )
}