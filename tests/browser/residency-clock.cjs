// Loopback Next server only. Preserve elapsed time and explicit Date arguments.
const RealDate=Date;
const offset=Date.parse("2026-12-16T10:00:00Z")-Date.now();
global.Date=class extends RealDate {
  constructor(...args){if(args.length)super(...args);else super(RealDate.now()+offset)}
  static now(){return RealDate.now()+offset}
}
Date.UTC=RealDate.UTC
Date.parse=RealDate.parse
