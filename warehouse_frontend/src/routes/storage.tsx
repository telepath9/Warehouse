import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/storage')({
  component: RouteComponent,
})

function RouteComponent() {
  return( 

    //qui credo dovrò usare useEffect
  <div>
    <h2 style={{color: "white"}}>Hello from Storage</h2>
  </div>
  )
}



