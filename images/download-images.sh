#!/bin/bash

# Script om houttexturen te downloaden van Pixabay

cd /Users/imace/documents/website-magnetischephouders/images

# Verwijder bestaande bestanden
rm -f *.jpg

echo "Foto's downloaden..."

# Zebra hout
curl -L -o zebra-1.jpg "https://cdn.pixabay.com/photo/2016/11/29/08/10/wood-1872667_1280.jpg"
curl -L -o zebra-2.jpg "https://cdn.pixabay.com/photo/2016/11/29/08/10/wood-1872667_1280.jpg"
curl -L -o zebra-3.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716533_1280.jpg"

# Mango hout
curl -L -o mango-1.jpg "https://cdn.pixabay.com/photo/2016/11/29/08/10/wood-1872655_1280.jpg"
curl -L -o mango-2.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716528_1280.jpg"

# Palm hout
curl -L -o palm-1.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716531_1280.jpg"
curl -L -o palm-2.jpg "https://cdn.pixabay.com/photo/2017/01/13/20/32/wood-1973589_1280.jpg"
curl -L -o palm-3.jpg "https://cdn.pixabay.com/photo/2017/04/10/08/34/wood-1973589_1280.jpg"
curl -L -o palm-4.jpg "https://cdn.pixabay.com/photo/2016/03/31/13/20/wood-1292628_1280.jpg"

# Walnut hout
curl -L -o walnut-1.jpg "https://cdn.pixabay.com/photo/2015/09/09/19/24/wood-934263_1280.jpg"
curl -L -o walnut-2.jpg "https://cdn.pixabay.com/photo/2017/01/13/20/32/wood-1973588_1280.jpg"

# Pecan hout
curl -L -o pecan-1.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716525_1280.jpg"
curl -L -o pecan-2.jpg "https://cdn.pixabay.com/photo/2016/11/29/08/10/wood-1872655_1280.jpg"
curl -L -o pecan-3.jpg "https://cdn.pixabay.com/photo/2016/11/29/08/10/wood-1872658_1280.jpg"
curl -L -o pecan-4.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716530_1280.jpg"
curl -L -o pecan-5.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716531_1280.jpg"

# Oak hout
curl -L -o oak-1.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716526_1280.jpg"
curl -L -o oak-2.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716527_1280.jpg"

# Jatoba hout
curl -L -o jatoba-1.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716528_1280.jpg"
curl -L -o jatoba-2.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716525_1280.jpg"
curl -L -o jatoba-3.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716526_1280.jpg"

# Hero afbeelding
curl -L -o placeholder-hero.jpg "https://cdn.pixabay.com/photo/2016/10/06/18/20/wood-1716522_1280.jpg"

echo "Klaar! Controlleer de bestanden..."
ls -lh
