import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://kjwqaibzmrbncgfdsimt.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqd3FhaWJ6bXJibmNnZmRzaW10Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNDkxMDgsImV4cCI6MjA5MjYyNTEwOH0.GxF_Hfd7NV_uUUrdkzEiB4bB-C-iKmFKHYYZI7ybr8Y'

const supabase = createClient(supabaseUrl,supabaseKey)

async function obtenerestudiantes()
{
    const{data,error} = await supabase
    .from('Estudiantes')
    .select('*')

    if(error)
    {
        console.log('Error:',error)
    }
    else
    {
        console.log('Datos:',data)
    }
}

obtenerestudiantes()
