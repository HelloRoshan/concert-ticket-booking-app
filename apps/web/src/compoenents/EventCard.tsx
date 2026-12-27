import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { UTC2LocalDateTime } from '../utils/utils';

export default function EventCard({event}: any) {
    return (
        <Card sx={{ maxWidth: 300, margin: '2px', width: '100%' }} className='m-4 w-a'>
            <CardActionArea
                component="a"
                href={`/event/${event.id}`}
            >
                <CardMedia
                component="img"
                height="140"
                image={event.imageUrl}
                />
                <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {event.title}
                </Typography>
                <Typography gutterBottom variant="body2" component="div" className='italic'>
                    {UTC2LocalDateTime(event.startAt)}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {event.description}
                </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    )
    
}