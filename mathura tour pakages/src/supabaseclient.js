import { createClient } from "@supabase/supabase-js";


import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bmgaypxaijacyqpimizn.supabase.co'
const supabaseKey ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtZ2F5cHhhaWphY3lxcGltaXpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwOTUzODEsImV4cCI6MjA3OTY3MTM4MX0.SXo-91rIv6ChlxRGt3fjcp8mlfwVU6jsjPJ8CCri8Iw'
const supabase = createClient(supabaseUrl, supabaseKey)