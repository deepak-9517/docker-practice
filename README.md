<!-- create docker image -->
-> docker build -t crud .

<!-- run docker image -->
docker run -it imageName

<!-- run docker with different port -->
docker run -t -p 4000:4000 crud-1

<!-- run docker volume access live changes -->
docker run --name run-nodeserver -p 4000:4000 --rm -v "C:/Users/deepa/Desktop/backup/node/crud-1:/app" crud-1
docker run --name containerName -p 4000:4000 --rm -v "filelocation:volumeFolderName" imageName



<!-- Yaml file in docker -->
  * A tool for managing multiple container easily
  * A YAML configuration file for defining multi-container
  * use YAML syntax (yet another markup language)

 <!-- Run docker yaml file -->
  docker compose up


  <!-- difference between docker and dockerHub -->