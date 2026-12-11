class ForumAPI {
	constructor() {
		this.nextpost = -1;
		this.category = Number(localStorage.getItem("cat") ?? 0);
		this.loading = false;
	}
	
	async addListener() {
		window.addEventListener("scroll", async () => {
			if (this.loading == false && this.nextpost >= 0 && window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
				this.loading = true;
				try {
					const requests = [];
					for (let i = 0; i < 10 && this.nextpost >= 0; i++) {requests.push(this.loadPost(this.nextpost--, this.category));}
					await Promise.all(requests);
				} 
				finally {this.loading = false;}
			}
		});
	}

	async loadPost(nextpost, category) {
		const response = await fetch(
			"https://forum-api.mrduckytesla.com/api/post/get?" +
			new URLSearchParams({
				num: nextpost,
				username: localStorage.getItem("username"),
				authkey: localStorage.getItem("authKey"),
				cat: category
			})
		);
	      			
	
		if (response.ok) {
						
			const post = await response.text();
			const params = new URLSearchParams(post);
						
			const postElement = document.createElement("div");
			postElement.style.textAlign = "center";
			postElement.style.position = "relative";
			postElement.style.paddingTop = "50px";
						
			const pfp = document.createElement("img");
			pfp.width="64"; pfp.height="64"; pfp.loading = "lazy"; pfp.decoding = "async";
			pfp.src = "https://avatars.githubusercontent.com/u/"+params.get("git")+"?s=64";
						
			const author = document.createElement("p");
			author.textContent = params.get("author");
						
			const title = document.createElement("h2");
			title.textContent = params.get("title");
						
			const time = document.createElement("p");
			time.textContent = new Date(Number(params.get("time"))).toLocaleString();
						
			const message = document.createElement("p");
			message.textContent = params.get("message");
							
			const corner = document.createElement("div");
			corner.style.display = "flex";
			corner.style.alignItems = "center";
			corner.style.gap = "10px";
			corner.style.position = "absolute";
			corner.style.left = "20px";
			corner.style.top = "-40px";
							
			corner.appendChild(pfp);
			corner.appendChild(author);
			corner.appendChild(time);
							
			postElement.appendChild(corner);
			postElement.appendChild(title);
			postElement.appendChild(message);
						
			document.getElementById("posts").appendChild(postElement);
			document.getElementById("posts").appendChild(document.createElement("hr"));
							
			// console.log(post);
		}
	}
	  			
	async loadPosts() {
		const countResponse = await fetch(
	    	"https://forum-api.mrduckytesla.com/api/post/count?" +
	      	new URLSearchParams({cat: this.category})
		);
	    const postnum = Number(await countResponse.text());
	      			
	    this.nextpost = postnum - 1;
	    
		const requests = [];
		for (let i = 0; i < 10 && this.nextpost >= 0; i++) {requests.push(this.loadPost(this.nextpost--, this.category));}
		await Promise.all(requests);
	} 
	  			
	async changeCategory(cat) {
		this.category = cat;
	  	localStorage.setItem("cat", cat);
	}
}
