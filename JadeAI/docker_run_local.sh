docker rm -f jadeai

docker rmi twwch/jadeai:latest

docker run -d --name jadeai --platform linux/amd64 -p 3003:3000 -e AUTH_SECRET=<your-generated-secret> -v ./jadeai-data:/app/data twwch/jadeai:latest
