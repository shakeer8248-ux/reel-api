export default async function handler(req, res) {

if (req.method !== "POST") {
return res.status(405).json({ error: "Only POST allowed" })
}

try {

const { url } = req.body

const api = await fetch(
"https://instagram-downloader-download-instagram-videos-stories.p.rapidapi.com/index?url=" + url,
{
headers:{
"x-rapidapi-host":"instagram-downloader-download-instagram-videos-stories.p.rapidapi.com",
"x-rapidapi-key":"99a5a01d29msh7f299a8c94bed0ap1ff6f4jsnb74a6335f608"
}
})

const data = await api.json()

res.status(200).json({
video:data.media
})

}catch(e){

res.status(500).json({
error:"failed"
})

}

}
