export interface Game {
    id: string;
    title: string;
    description: string;
    genre: string;
    releaseDate: string;
    downloadLink: string;
    systemRequirements: string;
}

export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}