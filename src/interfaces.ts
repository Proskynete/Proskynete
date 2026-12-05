export interface Article {
	title: string;
	link: string;
	pubDate: string;
}

type ContentType = 'feed' | 'carousel_container' | 'clips';

/** One review from `GET /users/review`; only the fields the README renders. */
export interface GetCommentFromADPListResponse {
	review: string;
	/** Epoch milliseconds. */
	createdOn: number;
	reviewedByUser: {
		name: string;
	};
}

export interface InstagramApiResponse {
	response: {
		body: {
			items: Item[];
		};
	};
}

export interface Item {
	code: string;
	caption: {
		content_type: string;
		text: string;
	} | null;
	image_versions2: {
		candidates: Candidates[];
	};
	product_type: ContentType;
}

export interface Candidates {
	estimated_scans_sizes: number[];
	scans_profile: string;
	height: number;
	width: number;
	url: string;
}

export interface InstagramImagesResponse {
	url: string;
	code: string;
	type: string;
	description: string;
}

/** Subset of the GitHub repos endpoint that this README actually renders. */
export interface GitHubRepositoryResponse {
	name: string;
	html_url: string;
	description: string | null;
	language: string | null;
	stargazers_count: number;
	archived: boolean;
	fork: boolean;
}

export interface FeaturedRepository {
	name: string;
	url: string;
	description: string;
	language: string;
	stars: number;
}

export interface PlaceholdersInterface {
	PERSONAL: {
		YEARS_OLD: string;
	};
	WEBSITE: {
		NUMBER_ARTICLES: string;
		ARTICLES_SHOWN: string;
		RSS: string;
	};
	SOCIAL_MEDIA: {
		INSTAGRAM: {
			NUMBER_IMAGES: string;
			SECTION_IMAGES: string;
			PROFILE: string;
			FILES: string;
		};
	};
	ADP_LIST: {
		COMMENTS: string;
		COUNT_COMMENTS: string;
	};
	GITHUB: {
		REPOSITORIES: string;
		REPOSITORIES_SHOWN: string;
	};
	TERMINAL: {
		TIBURONCIN: string;
	};
}

export interface BaseUrlInterface {
	NPM: string;
	WEBSITE: string;
	INSTAGRAM_API: string;
	ADP_LIST: string;
	GITHUB_API: string;
}

export interface UrlsInterface {
	RSS: string;
	ADP_LIST_COMMENTS: string;
}

export interface RegexpsInterface {
	TAG_ELEMENT: string;
}

export interface CountInterface {
	ARTICLES: number;
	IMAGES: number;
	COMMENTS: number;
	REPOSITORIES: number;
}
