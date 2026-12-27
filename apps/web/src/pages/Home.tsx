import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { useLoaderData } from "react-router";

function UTC2LocalDateTime(date: any) {
    return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

export default function Home() {
    const {events}  = useLoaderData();

    return (
        <>
            <h4 className="text-3xl font-bold tracking-tight text-gray-900 m-4mb-[48px]">What's On</h4>
            <h3 className="text-xl font-bold tracking-tight text-gray-500 mb-[24px] mt-[24px]">Upcoming Events</h3>
            <section className="flex flex-wrap justify-between gap-4">
                {
                    events.length > 1 ?
                    
                    events.map((event: any, index: number) => {
                        return(
                        <Card sx={{ maxWidth: 300, margin: '2px', width: '100%' }} key={index} className='m-4 w-a'>
                            <CardActionArea
                                component="a"
                                href={`/event/${event.id}`}
                            >
                                <CardMedia
                                component="img"
                                height="140"
                                image={event.image}
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    {event.title}
                                </Typography>
                                <Typography gutterBottom variant="h5" component="div">
                                    {UTC2LocalDateTime(event.startAt)}
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {event.description}
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>)
                    })
                    : 
                       ( <h1>No Events happening at the moment. Check again soon</h1>
                    )
                }
            </section>
        </>
    )
}