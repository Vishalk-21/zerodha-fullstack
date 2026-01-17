const {model}=require('mongoose');
const {WatchlistSchema}=require('../schemas/WatchlistSchema');

const WatchlistModel=new model('watchlists',WatchlistSchema);

module.exports={WatchlistModel};